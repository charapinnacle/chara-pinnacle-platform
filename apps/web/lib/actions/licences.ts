"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { getLicenceSettings, requestEvidenceLink, requestEvidenceUpload } from "@/lib/dal/licences";
import { getCountries } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { workforceLicencesMessages } from "@/lib/i18n/messages/network/workforce-licences";
import { workforceLicencesRefusalMessages } from "@/lib/i18n/messages/network/workforce-licences-refusals";
import { requestLang } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import {
  evidenceFileSchema,
  licenceFormSchema,
  licenceIdSchema,
  type EvidenceFile,
  type LicenceInput,
} from "@/lib/validation/licences";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

export type LicenceResult = { errors?: FieldErrors; message?: string; licenceId?: string };
export type EvidenceUploadResult = { message?: string; upload?: { path: string; token: string } };
export type EvidenceDownloadResult = { message?: string; url?: string };

// The database names the refused field; the form shows the message at it.
function invalidField(detail: string, lang: Locale): [keyof LicenceInput, string] | undefined {
  const t = workforceLicencesRefusalMessages(lang);
  const fields: Record<string, [keyof LicenceInput, string]> = {
    confirmation: ["confirmed", workforceLicencesMessages(lang).errors.confirmAccurate],
    valid_until: ["validUntil", t.dateOutOfRange],
    licence_number: ["licenceNumber", t.numberFormatThisCountry],
  };
  return fields[detail];
}

function refusal(error: PostgrestError, lang: Locale): LicenceResult {
  const t = workforceLicencesRefusalMessages(lang);
  if (error.message === "CHARA_CONFLICT" && error.details === "licence_number") {
    return { errors: { licenceNumber: t.duplicateNumber } };
  }
  const invalid = error.message === "CHARA_INVALID_INPUT" ? invalidField(error.details, lang) : undefined;
  if (invalid) return { errors: { [invalid[0]]: invalid[1] } };
  if (error.code === "23503") return { errors: { country: workforceLicencesMessages(lang).errors.countryFromList } };
  if (error.code === "P0002") return { message: t.gone };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_suspended") return { message: t.suspended };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.releaseOff };
  return { message: faultMessage(logFault("Licence change", error), lang) };
}

// The organisation from the slug, the caller an owner or admin at aal2 (requireOrgRole sends an aal1 session to two-step
// verification); the database checks all of it again.
async function managedOrganization(slug: string, lang: Locale) {
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) return null;
  if (!(await isReleased("release_partner_directories"))) return "release_off" as const;
  const { organization } = await requireOrgRole(lang, parsed.data, "admin", { hideFromOutsiders: true, partner: true });
  return organization;
}

// Adds a licence entry (licenceId null) or changes one, with the accuracy statement (FR-J2).
export async function saveLicence(slug: string, licenceId: string | null, input: LicenceInput): Promise<LicenceResult> {
  const lang = await requestLang();
  const failure = errorMessages(lang).genericFailure;
  const id = licenceId === null ? null : licenceIdSchema.safeParse(licenceId);
  if (id && !id.success) return { message: failure };
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: failure };
  if (organization === "release_off") return { message: workforceLicencesRefusalMessages(lang).releaseOff };

  const [countries, { patterns }] = await Promise.all([getCountries(lang), getLicenceSettings()]);
  const parsed = licenceFormSchema({ countries, patterns }, lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { country, issuingAuthority, licenceNumber, validUntil, confirmed } = parsed.data;
  const fields = {
    p_country_code: country,
    p_issuing_authority: issuingAuthority,
    p_licence_number: licenceNumber,
    p_valid_until: validUntil,
    p_confirmed: confirmed,
  };

  const supabase = await createClient();
  if (id) {
    const { error } = await supabase.rpc("update_partner_licence", { p_licence: id.data, ...fields });
    return error ? refusal(error, lang) : { licenceId: id.data };
  }
  const { data, error } = await supabase.rpc("add_partner_licence", { p_org: organization.id, ...fields });
  return error ? refusal(error, lang) : { licenceId: data };
}

export async function deleteLicence(slug: string, licenceId: string): Promise<{ message?: string }> {
  const lang = await requestLang();
  const failure = errorMessages(lang).genericFailure;
  const id = licenceIdSchema.safeParse(licenceId);
  if (!id.success) return { message: failure };
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: failure };
  if (organization === "release_off") return { message: workforceLicencesRefusalMessages(lang).releaseOff };
  const supabase = await createClient();
  const { error } = await supabase.rpc("delete_partner_licence", { p_licence: id.data });
  if (error && error.code !== "P0002") return refusal(error, lang);
  return {};
}

// The upload URL for the evidence of an entry: the browser then sends the file straight to Storage, so no file passes
// through a Next.js request.
export async function startEvidenceUpload(slug: string, licenceId: string, file: EvidenceFile): Promise<EvidenceUploadResult> {
  const lang = await requestLang();
  const failure = errorMessages(lang).genericFailure;
  const t = workforceLicencesRefusalMessages(lang);
  const id = licenceIdSchema.safeParse(licenceId);
  const parsedFile = evidenceFileSchema(lang).safeParse(file);
  if (!id.success) return { message: failure };
  if (!parsedFile.success) return { message: parsedFile.error.issues[0]?.message ?? failure };
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: failure };
  if (organization === "release_off") return { message: t.releaseOff };
  const upload = await requestEvidenceUpload(id.data, parsedFile.data);
  if ("refusal" in upload) {
    if (upload.refusal === "invalid_file") return { message: t.invalidFile };
    if (upload.refusal === "unavailable") return { message: t.gone };
    return { message: failure };
  }
  return { upload };
}

// A 60-second link that makes the browser save the scanned evidence of an entry; the opening is logged by the database.
export async function getEvidenceDownload(slug: string, licenceId: string): Promise<EvidenceDownloadResult> {
  const lang = await requestLang();
  const failure = errorMessages(lang).genericFailure;
  const t = workforceLicencesRefusalMessages(lang);
  const id = licenceIdSchema.safeParse(licenceId);
  if (!id.success) return { message: failure };
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: failure };
  if (organization === "release_off") return { message: t.releaseOff };
  const link = await requestEvidenceLink(id.data);
  if ("url" in link) return { url: link.url };
  if (link.refusal === "not_scanned") return { message: t.notScanned };
  if (link.refusal === "unavailable") return { message: t.gone };
  if (link.refusal === "rate_limited") return { message: t.rateLimited };
  return { message: failure };
}
