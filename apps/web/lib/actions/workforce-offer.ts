"use server";

import { redirect } from "next/navigation";
import { recordLimitPrompt } from "@/lib/actions/limits";
import { limitRefusalMessage } from "@/lib/billing/limits";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { workforceOfferMessages } from "@/lib/i18n/messages/network/workforce-offer";
import { requestLang } from "@/lib/i18n/server";
import { onboardingPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { fieldErrors, partnerTypeSchema, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";
import {
  toServiceTypes,
  workforceOfferSchema,
  type WorkforceOfferInput,
} from "@/lib/validation/workforce-offer";

export type SaveWorkforceOfferResult = { errors?: FieldErrors; message?: string; saved?: true };

// The database names the refused value; the form shows the message at its field.
function invalidField(lang: Locale): Record<string, [keyof WorkforceOfferInput, string]> {
  const t = workforceOfferMessages(lang).errors;
  return {
    occupation_id: ["occupations", t.fromList],
    industry_code: ["industries", t.fromList],
    language_code: ["languages", t.fromList],
    recruitment_type: ["recruitmentType", t.recruitmentTypeRequired],
    staffing_types: ["staffingTypes", t.staffingTypeRequired],
    staffing_service_required: ["staffingTypes", t.staffingServiceRequired],
    service_types: ["staffingTypes", t.fromList],
    founded_year: ["foundedYear", t.yearBetween(new Date().getFullYear())],
  };
}

// What you offer (FR-K2), from the onboarding step or the workforce profile page. The organisation comes from the slug,
// checked against the caller's membership and role; aal1 is enough (onboarding comes before the Security step), and the
// database checks all of it again. From onboarding a save continues with the next step.
export async function saveWorkforceOffer(
  slug: string,
  input: WorkforceOfferInput,
  { onboarding }: { onboarding: boolean },
): Promise<SaveWorkforceOfferResult | undefined> {
  const lang = await requestLang();
  const t = workforceOfferMessages(lang).errors;
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return { message: errorMessages(lang).genericFailure };
  if (!(await isReleased("release_partner_directories"))) return { message: t.releaseOff };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "admin", {
    mfa: false,
    hideFromOutsiders: true,
    partner: true,
  });
  const type = partnerTypeSchema.parse(organization.type);
  const parsed = workforceOfferSchema(type, lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const offer = parsed.data;

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_organization_workforce_offer", {
    p_org: organization.id,
    p_occupations: offer.occupations,
    p_industries: offer.industries,
    p_languages: offer.languages,
    p_recruitment_type: offer.recruitmentType,
    p_service_types: toServiceTypes(type, offer),
    p_workforce_size_band: offer.sizeBand === "" ? undefined : offer.sizeBand,
    p_founded_year: offer.foundedYear === "" ? undefined : Number(offer.foundedYear),
  });
  if (error) {
    if (error.message === "CHARA_LIMIT_REACHED") {
      await recordLimitPrompt(organization.id, error.details);
      return { errors: { occupations: limitRefusalMessage(error.details, type, lang) } };
    }
    const invalid = error.message === "CHARA_INVALID_INPUT" ? invalidField(lang)[error.details] : undefined;
    if (invalid) return { errors: { [invalid[0]]: invalid[1] } };
    if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_suspended") return { message: t.suspended };
    if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.releaseOff };
    console.error("Saving the workforce offer failed", { code: error.code, message: error.message });
    return { message: errorMessages(lang).genericFailure };
  }
  if (onboarding) redirect(onboardingPath(lang));
  return { saved: true };
}
