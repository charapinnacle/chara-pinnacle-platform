"use server";

import type { Database } from "@chara-pinnacle/db-types";
import type { PostgrestError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { refreshAppShell } from "@/lib/app/refresh-shell";
import { requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { passportActionMessages } from "@/lib/i18n/messages/worker/passport-actions";
import { passportValidationMessages } from "@/lib/i18n/messages/worker/passport-validation";
import { requestLang } from "@/lib/i18n/server";
import { homePath, onboardingPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import {
  authorizationSchema,
  basicsSchema,
  codeSchema,
  createPassportSchema,
  experienceSchema,
  idSchema,
  languageSchema,
  occupationSchema,
  preferredCountrySchema,
  skillFormSchema,
  type AuthorizationInput,
  type BasicsInput,
  type CreatePassportInput,
  type ExperienceInput,
  type LanguageInput,
  type OccupationInput,
  type PreferredCountryInput,
  type SkillInput,
} from "@/lib/validation/passport";
import {
  educationSchema,
  employmentSchema,
  employmentTypeSchema,
  industryCodeSchema,
  preferredEmploymentTypeSchema,
  preferredIndustrySchema,
  trainingSchema,
  type EducationInput,
  type EmploymentInput,
  type PreferredEmploymentTypeInput,
  type PreferredIndustryInput,
  type TrainingInput,
} from "@/lib/validation/passport-extensions";
import { rememberWelcome } from "@/lib/welcome-cookie";

export type PassportResult = { errors?: FieldErrors; message?: string };

const refusedDates: Record<string, string> = { available_from: "availableFrom", expires_on: "expiresOn" };

// The limits and the date windows are the database's to enforce; a refusal is shown without repeating the number.
function refusal(error: PostgrestError, lang: Locale): PassportResult {
  const t = passportActionMessages(lang);
  const limits: Record<string, string> = t.limits;
  if (error.message === "CHARA_LIMIT_REACHED" && error.details && limits[error.details]) {
    return { message: limits[error.details] };
  }
  if (error.message === "CHARA_INVALID_INPUT" && error.details && refusedDates[error.details]) {
    return { errors: { [refusedDates[error.details]]: t.dateRefused } };
  }
  if (error.code === "23505") return { message: t.alreadyAdded };
  if (error.code === "23514" || error.code === "23503" || error.message === "CHARA_INVALID_INPUT") {
    return { message: t.checkValues };
  }
  return { message: faultMessage(logFault("Passport action", error), lang) };
}

function settle(error: PostgrestError | null, lang: Locale): PassportResult {
  if (error) return refusal(error, lang);
  revalidatePath(`/${lang}/passport`);
  revalidatePath(homePath(lang, "worker"));
  return {};
}

export async function createPassport(input: CreatePassportInput): Promise<PassportResult | undefined> {
  const lang = await requestLang();
  const user = await requireUser(lang);
  const parsed = createPassportSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { firstName, lastName, country } = parsed.data;

  const supabase = await createClient();
  const { error } = await supabase.rpc("create_worker_passport", {
    p_first_name: firstName,
    p_last_name: lastName,
    p_current_country: country,
    // The database accepts only English as the preferred language for now.
    p_preferred_lang: defaultLocale,
  });
  // A second submit of the same form finds the passport already created, which is what the person wanted.
  if (error && error.code !== "23505") return refusal(error, lang);
  refreshAppShell();
  await rememberWelcome(user.id);
  redirect(onboardingPath(lang, "welcome"));
}

type ProfileUpdate = Database["public"]["Tables"]["worker_profiles"]["Update"];

async function updateProfile(values: ProfileUpdate, lang: Locale): Promise<PassportResult> {
  const { id } = await requireUser(lang);
  const supabase = await createClient();
  const { data, error } = await supabase.from("worker_profiles").update(values).eq("user_id", id).select("user_id");
  if (error) return refusal(error, lang);
  if (data.length === 0) redirect(onboardingPath(lang));
  return settle(null, lang);
}

export async function saveBasics(input: BasicsInput): Promise<PassportResult> {
  const lang = await requestLang();
  const parsed = basicsSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { firstName, lastName, headline, country, city } = parsed.data;
  return updateProfile({ first_name: firstName, last_name: lastName, headline, current_country: country, current_city: city }, lang);
}

export async function saveOccupation(input: OccupationInput): Promise<PassportResult> {
  const lang = await requestLang();
  const parsed = occupationSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  return updateProfile({ occupation_id: parsed.data.occupation }, lang);
}

export async function saveExperience(input: ExperienceInput): Promise<PassportResult> {
  const lang = await requestLang();
  const parsed = experienceSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { yearsExperience, availability, availableFrom } = parsed.data;
  return updateProfile(
    {
      years_experience: yearsExperience,
      availability,
      available_from: availableFrom,
    },
    lang,
  );
}

export async function addSkill(input: SkillInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = skillFormSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.from("worker_skills").insert({ worker_user_id: id, skill: parsed.data.skill });
  if (error?.code === "23505") return { errors: { skill: passportValidationMessages(lang).skillDuplicate } };
  return settle(error, lang);
}

export async function removeSkill(skillId: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = idSchema.safeParse(skillId);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle((await supabase.from("worker_skills").delete().eq("worker_user_id", id).eq("id", parsed.data)).error, lang);
}

export async function addLanguage(input: LanguageInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = languageSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const { language, level } = parsed.data;
  return settle(
    (await supabase.from("worker_languages").insert({ worker_user_id: id, language_code: language, cefr_level: level }))
      .error,
    lang,
  );
}

export async function removeLanguage(code: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = codeSchema.safeParse(code);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle(
    (await supabase.from("worker_languages").delete().eq("worker_user_id", id).eq("language_code", parsed.data)).error,
    lang,
  );
}

export async function addPreferredCountry(input: PreferredCountryInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = preferredCountrySchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  return settle(
    (await supabase.from("worker_preferred_countries").insert({ worker_user_id: id, country_code: parsed.data.country }))
      .error,
    lang,
  );
}

export async function removePreferredCountry(code: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = codeSchema.safeParse(code);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle(
    (await supabase.from("worker_preferred_countries").delete().eq("worker_user_id", id).eq("country_code", parsed.data))
      .error,
    lang,
  );
}

export async function addAuthorization(input: AuthorizationInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = authorizationSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const { country, expiresOn } = parsed.data;
  return settle(
    (await supabase.from("worker_work_authorizations").insert({ worker_user_id: id, country_code: country, expires_on: expiresOn }))
      .error,
    lang,
  );
}

export async function removeAuthorization(code: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = codeSchema.safeParse(code);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle(
    (await supabase.from("worker_work_authorizations").delete().eq("worker_user_id", id).eq("country_code", parsed.data))
      .error,
    lang,
  );
}

export async function addTraining(input: TrainingInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = trainingSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { course, provider, yearCompleted } = parsed.data;
  const supabase = await createClient();
  return settle(
    (await supabase.from("worker_training").insert({ worker_user_id: id, course, provider, year_completed: yearCompleted }))
      .error,
    lang,
  );
}

export async function updateTraining(entryId: string, input: TrainingInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const entry = idSchema.safeParse(entryId);
  if (!entry.success) return { message: errorMessages(lang).genericFailure };
  const parsed = trainingSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { course, provider, yearCompleted } = parsed.data;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("worker_training")
    .update({ course, provider, year_completed: yearCompleted })
    .eq("worker_user_id", id)
    .eq("id", entry.data)
    .select("id");
  if (error) return refusal(error, lang);
  if (data.length === 0) return { message: passportActionMessages(lang).entryGone };
  return settle(null, lang);
}

export async function addEducation(input: EducationInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = educationSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  return settle((await supabase.from("worker_education").insert({ worker_user_id: id, ...educationRow(parsed.data) })).error, lang);
}

export async function updateEducation(entryId: string, input: EducationInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const entry = idSchema.safeParse(entryId);
  if (!entry.success) return { message: errorMessages(lang).genericFailure };
  const parsed = educationSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("worker_education")
    .update(educationRow(parsed.data))
    .eq("worker_user_id", id)
    .eq("id", entry.data)
    .select("id");
  if (error) return refusal(error, lang);
  if (data.length === 0) return { message: passportActionMessages(lang).entryGone };
  return settle(null, lang);
}

export async function removeEducation(entryId: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = idSchema.safeParse(entryId);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle((await supabase.from("worker_education").delete().eq("worker_user_id", id).eq("id", parsed.data)).error, lang);
}

function educationRow(value: { institution: string; qualification: string; fieldOfStudy: string | null; startYear: number | null; endYear: number | null }) {
  return {
    institution: value.institution,
    qualification: value.qualification,
    field_of_study: value.fieldOfStudy,
    start_year: value.startYear,
    end_year: value.endYear,
  };
}

export async function removeTraining(entryId: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = idSchema.safeParse(entryId);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle((await supabase.from("worker_training").delete().eq("worker_user_id", id).eq("id", parsed.data)).error, lang);
}

export async function addEmployment(input: EmploymentInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = employmentSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { role, employerName, country, fromMonth, toMonth } = parsed.data;
  const supabase = await createClient();
  return settle(
    (
      await supabase.from("worker_employment_history").insert({
        worker_user_id: id,
        role,
        employer_name: employerName,
        country_code: country,
        from_month: fromMonth,
        to_month: toMonth,
      })
    ).error,
    lang,
  );
}

export async function updateEmployment(entryId: string, input: EmploymentInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const entry = idSchema.safeParse(entryId);
  if (!entry.success) return { message: errorMessages(lang).genericFailure };
  const parsed = employmentSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { role, employerName, country, fromMonth, toMonth } = parsed.data;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("worker_employment_history")
    .update({ role, employer_name: employerName, country_code: country, from_month: fromMonth, to_month: toMonth })
    .eq("worker_user_id", id)
    .eq("id", entry.data)
    .select("id");
  if (error) return refusal(error, lang);
  if (data.length === 0) return { message: passportActionMessages(lang).entryGone };
  return settle(null, lang);
}

export async function removeEmployment(entryId: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = idSchema.safeParse(entryId);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle(
    (await supabase.from("worker_employment_history").delete().eq("worker_user_id", id).eq("id", parsed.data)).error,
    lang,
  );
}

export async function addPreferredIndustry(input: PreferredIndustryInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = preferredIndustrySchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  return settle(
    (await supabase.from("worker_preferred_industries").insert({ worker_user_id: id, industry_code: parsed.data.industry }))
      .error,
    lang,
  );
}

export async function removePreferredIndustry(code: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = industryCodeSchema.safeParse(code);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle(
    (await supabase.from("worker_preferred_industries").delete().eq("worker_user_id", id).eq("industry_code", parsed.data))
      .error,
    lang,
  );
}

export async function addPreferredEmploymentType(input: PreferredEmploymentTypeInput): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = preferredEmploymentTypeSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  return settle(
    (
      await supabase
        .from("worker_preferred_employment_types")
        .insert({ worker_user_id: id, employment_type: parsed.data.employmentType })
    ).error,
    lang,
  );
}

export async function removePreferredEmploymentType(type: string): Promise<PassportResult> {
  const lang = await requestLang();
  const { id } = await requireUser(lang);
  const parsed = employmentTypeSchema(lang).safeParse(type);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const supabase = await createClient();
  return settle(
    (
      await supabase
        .from("worker_preferred_employment_types")
        .delete()
        .eq("worker_user_id", id)
        .eq("employment_type", parsed.data)
    ).error,
    lang,
  );
}
