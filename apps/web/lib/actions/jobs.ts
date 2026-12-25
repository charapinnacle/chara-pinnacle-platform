"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";
import { getJobLimit } from "@/lib/dal/hiring";
import { requireOrgRole } from "@/lib/dal/session";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { jobRefusalMessages } from "@/lib/i18n/messages/company/jobs-actions";
import { jobValidationMessages } from "@/lib/i18n/messages/company/jobs-validation";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { cityBeforePublishing, cityOfVacancy, type LimitPrompt } from "@/lib/jobs/lifecycle";
import { jobStatusLabels } from "@/lib/jobs/presentation";
import { reportQuotaRefused } from "@/lib/quota-refused";
import { jobPath, jobsPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { jobFormSchema, jobIdSchema, toJobInsert, toJobUpdate, type JobFormInput } from "@/lib/validation/job";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

type JobActionResult = { errors?: FieldErrors; message?: string; limitReached?: LimitPrompt; saved?: true };

// The constraints a value the schema let through can still fail, each with the field it belongs to.
function fieldByConstraint(lang: Locale): Record<string, [field: keyof JobFormInput, message: string]> {
  const t = jobRefusalMessages(lang);
  const v = jobValidationMessages(lang);
  return {
    jobs_title_check: ["title", t.checkValue],
    jobs_description_check: ["description", t.checkValue],
    jobs_city_check: ["city", t.checkValue],
    jobs_occupation_id_fkey: ["occupation", v.selectOccupation],
    jobs_industry_code_fkey: ["industry", v.selectIndustry],
    jobs_country_code_fkey: ["country", v.selectCountry],
    jobs_salary_currency_fkey: ["salaryCurrency", v.selectCurrency],
    jobs_salary_min_check: ["salaryMin", t.checkValue],
    jobs_salary_max_check: ["salaryMax", t.checkValue],
    jobs_salary_order: ["salaryMin", v.salaryOrder],
    jobs_required_experience_years_check: ["requiredExperience", t.checkValue],
    jobs_salary_terms: ["salaryCurrency", t.salaryTerms],
  };
}

type Client = Awaited<ReturnType<typeof createClient>>;

// The daily quota of the member or of the organization (SA-06) is spent: an expected refusal, not a failure.
function quotaRefusal(lang: Locale): JobActionResult {
  reportQuotaRefused("audited_write", "vacancy");
  return { message: jobRefusalMessages(lang).tooManyChanges };
}

function refusal(error: PostgrestError, lang: Locale): JobActionResult {
  const constraint = /constraint "([^"]+)"/.exec(error.message)?.[1];
  const known = constraint ? fieldByConstraint(lang)[constraint] : undefined;
  if (known) return { errors: { [known[0]]: known[1] } };
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "city") return { errors: { city: cityOfVacancy(lang) } };
  if (error.code === "42501") return { message: jobRefusalMessages(lang).notAllowed };
  if (error.message === "CHARA_RATE_LIMITED") return quotaRefusal(lang);
  console.error("Saving the vacancy failed", { code: error.code, message: error.message });
  return { message: errorMessages(lang).genericFailure };
}

const fieldNamesSchema = z.array(jobFormSchema(defaultLocale).keyof()).min(1);

// Feeds the validation error rate of FR-C1 with the names of the fields at fault. Best effort: a failure to record it
// never reaches the person filling the form.
async function recordInvalidForm(supabase: Client, organizationId: string, fields: string[]): Promise<void> {
  const names = fieldNamesSchema.safeParse(fields);
  if (!names.success) return;
  const { error } = await supabase.rpc("record_job_form_invalid", {
    p_org: organizationId,
    p_fields: [...new Set(names.data)],
  });
  if (error) console.error("Recording the refused vacancy form failed", { code: error.code, message: error.message });
}

// The organization comes from the slug in the address, checked against the caller's membership and role on every call;
// nothing about the organization, the status or the author is read from the form.
export async function createJob(slug: string, input: JobFormInput): Promise<JobActionResult | undefined> {
  const lang = await requestLang();
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return { message: errorMessages(lang).genericFailure };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "admin", {
    mfa: false,
    hideFromOutsiders: true,
  });
  const supabase = await createClient();
  const parsed = jobFormSchema(lang).safeParse(input);
  if (!parsed.success) {
    const errors = fieldErrors(parsed.error);
    await recordInvalidForm(supabase, organization.id, Object.keys(errors));
    return { errors };
  }

  const { data, error } = await supabase
    .from("jobs")
    .insert(toJobInsert(parsed.data, organization.id))
    .select("id")
    .single();
  if (error) {
    const result = refusal(error, lang);
    if (result.errors) await recordInvalidForm(supabase, organization.id, Object.keys(result.errors));
    return result;
  }
  redirect(jobPath(lang, organization.slug, data.id));
}

// As createJob, with the vacancy id from the address. Only the content columns are sent, so the status, the moderation
// state and the organization stay as they are; the policy refuses a suspended organization and every non-manager, which
// leaves no row to update, and the trigger jobs_guard_filled refuses a filled vacancy. A refused edit is not reported for
// the validation error rate: that rate is of new vacancies.
export async function updateJob(slug: string, id: string, input: JobFormInput): Promise<JobActionResult> {
  const lang = await requestLang();
  const t = jobRefusalMessages(lang);
  const parsedSlug = slugSchema.safeParse(slug);
  const parsedId = jobIdSchema.safeParse(id);
  if (!parsedSlug.success || !parsedId.success) return { message: errorMessages(lang).genericFailure };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "admin", {
    mfa: false,
    hideFromOutsiders: true,
  });
  const parsed = jobFormSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("jobs")
    .update(toJobUpdate(parsed.data))
    .eq("id", parsedId.data)
    .eq("organization_id", organization.id)
    .is("deleted_at", null)
    .select("id")
    .maybeSingle();
  if (error?.message === "CHARA_INVALID_TRANSITION" && error.details === "filled") return { message: t.filled };
  if (error) return refusal(error, lang);
  if (!data) return { message: organization.suspended ? t.notAllowed : t.notFound };
  revalidatePath(jobsPath(lang, organization.slug));
  revalidatePath(jobPath(lang, organization.slug, parsedId.data));
  return { saved: true };
}

// Reports a form that was refused in the browser; the server records its own refusals in createJob.
export async function reportInvalidJobForm(slug: string, fields: string[]): Promise<void> {
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return;
  const { organization } = await requireOrgRole(await requestLang(), parsedSlug.data, "admin", {
    mfa: false,
    hideFromOutsiders: true,
  });
  await recordInvalidForm(await createClient(), organization.id, fields);
}

const statusChangeSchema = z.object({ id: jobIdSchema, to: z.enum(["open", "paused", "closed", "filled"]) });

// The prompt is the one place the plan limit is shown to a person, so each one is reported for the KPI of FR-C6; the
// database records it only when the organization really is at its limit. Best effort, as recordInvalidForm.
async function recordLimitPrompt(supabase: Client, organizationId: string): Promise<void> {
  const { error } = await supabase.rpc("record_job_limit_prompt", { p_org: organizationId });
  if (error) console.error("Recording the limit prompt failed", { code: error.code, message: error.message });
}

// The trigger refused the change because the plan allows no more open vacancies. The numbers come from the database
// after the refusal, so the prompt shows what the other admin's publish left behind.
async function limitRefusal(supabase: Client, organizationId: string, lang: Locale): Promise<JobActionResult> {
  const limitReached = await getJobLimit(organizationId).catch(() => null);
  if (!limitReached) return { message: jobRefusalMessages(lang).limitReached };
  await recordLimitPrompt(supabase, organizationId);
  return { limitReached };
}

// The trigger refused a first publish because the free plan's vacancies are all published (detail published_jobs).
async function allowanceRefusal(organizationId: string, lang: Locale): Promise<JobActionResult> {
  const limit = await getJobLimit(organizationId).catch(() => null);
  return limit ? { limitReached: { ...limit, allowanceUsed: true } } : { message: jobRefusalMessages(lang).allowanceUsed };
}

// The database guard decides which change is allowed; a refusal as an invalid transition means another person moved the
// vacancy since this page was loaded, so the message names the status it has now.
async function statusRefusal(
  error: PostgrestError,
  supabase: Client,
  organizationId: string,
  id: string,
  lang: Locale,
): Promise<JobActionResult> {
  const t = jobRefusalMessages(lang);
  if (error.message === "CHARA_LIMIT_REACHED" && error.details === "active_jobs") return limitRefusal(supabase, organizationId, lang);
  if (error.message === "CHARA_LIMIT_REACHED" && error.details === "published_jobs") return allowanceRefusal(organizationId, lang);
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "city") return { message: cityBeforePublishing(lang) };
  if (error.message === "CHARA_INVALID_TRANSITION") {
    const { data } = await supabase.from("jobs").select("status").eq("id", id).eq("organization_id", organizationId).maybeSingle();
    return { message: data ? t.changedElsewhereNow(jobStatusLabels(lang)[data.status]) : t.changedElsewhere };
  }
  if (error.code === "42501") return { message: t.statusNotAllowed };
  if (error.message === "CHARA_RATE_LIMITED") return quotaRefusal(lang);
  console.error("Change vacancy status failed", { code: error.code, message: error.message });
  return { message: errorMessages(lang).genericFailure };
}

// The organization comes from the slug and the caller's role as for createJob; only the target status is read from the
// call, and the guard in the database checks it against the status the vacancy has now.
export async function changeJobStatus(
  slug: string,
  id: string,
  to: z.input<typeof statusChangeSchema>["to"],
): Promise<JobActionResult> {
  const lang = await requestLang();
  const parsedSlug = slugSchema.safeParse(slug);
  const parsed = statusChangeSchema.safeParse({ id, to });
  if (!parsedSlug.success || !parsed.success) return { message: errorMessages(lang).genericFailure };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "admin", {
    mfa: false,
    hideFromOutsiders: true,
  });
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("jobs")
    .update({ status: parsed.data.to })
    .eq("id", parsed.data.id)
    .eq("organization_id", organization.id)
    .is("deleted_at", null)
    .select("id")
    .maybeSingle();
  const result = error
    ? await statusRefusal(error, supabase, organization.id, parsed.data.id, lang)
    : data
      ? {}
      : { message: jobRefusalMessages(lang).notFound };
  revalidatePath(jobsPath(lang, organization.slug));
  revalidatePath(jobPath(lang, organization.slug, parsed.data.id));
  return result;
}
