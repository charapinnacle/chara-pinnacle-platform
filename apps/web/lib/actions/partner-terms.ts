"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { getPartnerKind } from "@/lib/dal/workforce-offer";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { workforceTermsMessages } from "@/lib/i18n/messages/network/workforce-terms";
import { requestLang } from "@/lib/i18n/server";
import { hasAmount, hasCurrency, type FeeModel } from "@/lib/responses/presentation";
import { standardTermsSchema, trackRecordSchemaIn, type StandardTermsInput, type TrackRecordInput } from "@/lib/partners/terms-and-record";
import { workforceProfilePath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

export type TermsResult = {
  errors?: FieldErrors;
  message?: string;
  saved?: true;
};

// The organisation from the slug, the caller an owner or admin at aal2; the database checks all of it again.
async function managedOrganization(slug: string, lang: Locale) {
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) return null;
  if (!(await isReleased("release_partner_directories"))) return "release_off" as const;
  const { organization } = await requireOrgRole(lang, parsed.data, "admin", { hideFromOutsiders: true, partner: true });
  return organization;
}

function fieldOfDetail(lang: Locale): Record<string, [string, string]> {
  const t = workforceTermsMessages(lang).errors;
  return {
    fee_model_for_kind: ["feeModel", t.feeModelForKind],
    fee_currency: ["feeCurrency", t.currencyFromList],
    standard_terms: ["feeAmount", t.checkAmount],
    countries_placed: ["countriesPlaced", t.countriesFromList],
    track_record: ["placementsLastYear", t.wholeNumber],
  };
}

function refusal(error: PostgrestError, action: string, lang: Locale): TermsResult {
  const t = workforceTermsMessages(lang).errors;
  const field = error.message === "CHARA_INVALID_INPUT" ? fieldOfDetail(lang)[error.details] : undefined;
  if (field) return { errors: { [field[0]]: field[1] } };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_suspended") return { message: t.suspended };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.releaseOff };
  return { message: faultMessage(logFault(action, error), lang) };
}

// Saves the standard terms of the company: the fee models of its kind, the guarantee with a placement fee and the
// shortest assignment with a rate.
export async function saveStandardTerms(slug: string, input: StandardTermsInput): Promise<TermsResult> {
  const lang = await requestLang();
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: errorMessages(lang).genericFailure };
  if (organization === "release_off") return { message: workforceTermsMessages(lang).errors.releaseOff };
  const parsed = standardTermsSchema(await getPartnerKind(organization), lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const values = parsed.data;
  const model = values.feeModel as FeeModel;
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_partner_standard_terms", {
    p_org: organization.id,
    p_fee_model: model,
    p_fee_amount: hasAmount(model) ? Number(values.feeAmount) : undefined,
    p_fee_currency: hasCurrency(model) ? values.feeCurrency : undefined,
    p_guarantee_days: values.guaranteeDays === "" ? undefined : Number(values.guaranteeDays),
    p_min_assignment_weeks: values.minAssignmentWeeks === "" ? undefined : Number(values.minAssignmentWeeks),
    p_note: values.note === "" ? undefined : values.note,
  });
  if (error) return refusal(error, "Saving the standard terms", lang);
  revalidatePath(workforceProfilePath(lang, organization.slug));
  return { saved: true };
}

export async function saveTrackRecord(slug: string, input: TrackRecordInput): Promise<TermsResult> {
  const lang = await requestLang();
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: errorMessages(lang).genericFailure };
  if (organization === "release_off") return { message: workforceTermsMessages(lang).errors.releaseOff };
  const parsed = trackRecordSchemaIn(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const supabase = await createClient();
  const { error } = await supabase.rpc("set_partner_track_record", {
    p_org: organization.id,
    p_placements_last_year: parsed.data.placementsLastYear === "" ? undefined : Number(parsed.data.placementsLastYear),
    p_countries_placed: parsed.data.countriesPlaced,
  });
  if (error) return refusal(error, "Saving the track record", lang);
  revalidatePath(workforceProfilePath(lang, organization.slug));
  return { saved: true };
}
