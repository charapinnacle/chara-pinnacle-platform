"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { recordLimitPrompt } from "@/lib/actions/limits";
import { limitRefusalMessage } from "@/lib/billing/limits";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { workforceAvailabilityMessages } from "@/lib/i18n/messages/network/workforce-availability";
import { workforceAvailabilityRefusalMessages } from "@/lib/i18n/messages/network/workforce-availability-refusals";
import { requestLang } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";
import { fieldErrors, partnerTypeSchema, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";
import { listingFormSchema, listingIdSchema, type ListingInput } from "@/lib/validation/workforce-availability";

export type ListingResult = { errors?: FieldErrors; message?: string; saved?: true };

type ManagedOrganization = { id: string; type: string };

// The database names the refused field; the form shows the message at it.
function invalidField(detail: string, lang: Locale): [keyof ListingInput, string] | undefined {
  const errors = workforceAvailabilityMessages(lang).errors;
  const fields: Record<string, [keyof ListingInput, string]> = {
    occupation_not_in_profile: ["occupation", errors.occupationNotOffered],
    source_country_not_in_profile: ["country", errors.countryNotSourced],
    available_from: ["availableFrom", workforceAvailabilityRefusalMessages(lang).dateOutOfRange],
  };
  return fields[detail];
}

async function refusal(error: PostgrestError, organization: ManagedOrganization, lang: Locale): Promise<ListingResult> {
  const t = workforceAvailabilityRefusalMessages(lang);
  if (error.message === "CHARA_CONFLICT" && error.details === "listing") {
    return { errors: { country: t.alreadyListed } };
  }
  const invalid = error.message === "CHARA_INVALID_INPUT" ? invalidField(error.details, lang) : undefined;
  if (invalid) return { errors: { [invalid[0]]: invalid[1] } };
  if (error.message === "CHARA_LIMIT_REACHED") {
    await recordLimitPrompt(organization.id, error.details);
    return { message: limitRefusalMessage(error.details, partnerTypeSchema.parse(organization.type), lang) };
  }
  if (error.code === "P0002") return { message: t.gone };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_suspended") return { message: t.suspended };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.releaseOff };
  return { message: faultMessage(logFault("Availability change", error), lang) };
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

// Adds a listing (listingId null) or changes the numbers and the date of one (FR-K3 AC1, AC2). The occupation, the
// country and the date bound are the database's to check against the profile and the settings.
export async function saveListing(slug: string, listingId: string | null, input: ListingInput): Promise<ListingResult> {
  const lang = await requestLang();
  const failure = errorMessages(lang).genericFailure;
  const id = listingId === null ? null : listingIdSchema.safeParse(listingId);
  if (id && !id.success) return { message: failure };
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: failure };
  if (organization === "release_off") return { message: workforceAvailabilityRefusalMessages(lang).releaseOff };

  const parsed = listingFormSchema({}, lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { occupation, country, available, monthlyCapacity, availableFrom, languageCode, languageLevel, minExperienceYears, certificates } =
    parsed.data;
  const values = {
    p_available: Number(available),
    p_monthly_capacity: Number(monthlyCapacity),
    p_available_from: availableFrom,
  };

  const supabase = await createClient();
  const saved = id
    ? await supabase.rpc("update_workforce_availability", { p_listing: id.data, ...values }).then(({ error }) => ({ data: id.data, error }))
    : await supabase.rpc("add_workforce_availability", {
        p_org: organization.id,
        p_occupation_id: occupation,
        p_source_country: country,
        ...values,
      });
  if (saved.error) return refusal(saved.error, organization, lang);
  if (saved.data === null) return { saved: true };
  // The skills sit beside the numbers (set_listing_skills); if only they fail, the listing stays saved and says so.
  const skills = await supabase.rpc("set_listing_skills", {
    p_listing: saved.data,
    p_language_code: languageCode === "" ? undefined : languageCode,
    p_language_level: languageLevel === "" ? undefined : languageLevel,
    p_min_experience_years: minExperienceYears === "" ? undefined : Number(minExperienceYears),
    p_certificates: certificates === "" ? undefined : certificates,
  });
  if (skills.error) {
    logFault("Saving the listing skills", skills.error);
    return { saved: true, message: workforceAvailabilityRefusalMessages(lang).skillsNotSaved };
  }
  return { saved: true };
}

// Confirms a listing unchanged, so it stays or becomes visible again (FR-K3 AC6, AC10).
export async function confirmListing(slug: string, listingId: string): Promise<{ message?: string }> {
  const lang = await requestLang();
  const failure = errorMessages(lang).genericFailure;
  const id = listingIdSchema.safeParse(listingId);
  if (!id.success) return { message: failure };
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: failure };
  if (organization === "release_off") return { message: workforceAvailabilityRefusalMessages(lang).releaseOff };
  const supabase = await createClient();
  const { error } = await supabase.rpc("confirm_workforce_availability", { p_listing: id.data });
  return error ? { message: (await refusal(error, organization, lang)).message ?? failure } : {};
}

export async function deleteListing(slug: string, listingId: string): Promise<{ message?: string }> {
  const lang = await requestLang();
  const failure = errorMessages(lang).genericFailure;
  const id = listingIdSchema.safeParse(listingId);
  if (!id.success) return { message: failure };
  const organization = await managedOrganization(slug, lang);
  if (organization === null) return { message: failure };
  if (organization === "release_off") return { message: workforceAvailabilityRefusalMessages(lang).releaseOff };
  const supabase = await createClient();
  const { error } = await supabase.rpc("delete_workforce_availability", { p_listing: id.data });
  if (error && error.code !== "P0002") return { message: (await refusal(error, organization, lang)).message ?? failure };
  return {};
}
