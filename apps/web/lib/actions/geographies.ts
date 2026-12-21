"use server";

import { redirect } from "next/navigation";
import { recordLimitPrompt } from "@/lib/actions/limits";
import { limitRefusalMessage } from "@/lib/billing/limits";
import { getLicenceRequiredDestinations } from "@/lib/dal/hiring-rules";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { workforceGeographiesMessages } from "@/lib/i18n/messages/network/workforce-geographies";
import { requestLang } from "@/lib/i18n/server";
import { onboardingPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { geographiesSchema, type GeographiesInput } from "@/lib/validation/geographies";
import { fieldErrors, partnerTypeSchema, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

// licencePrompts: the served countries that need a licence the company does not hold (FR-K1 AC8).
export type SaveGeographiesResult = { errors?: FieldErrors; message?: string; saved?: true; licencePrompts?: string[] };

// Where you serve (FR-K1), from the onboarding step or the workforce profile page. The organisation comes from the slug,
// checked against the caller's membership and role; aal1 is enough (FR-K1 AC6), and the database checks all of it again.
// From onboarding a save continues with the next step.
export async function saveOrganizationGeographies(
  slug: string,
  input: GeographiesInput,
  { onboarding }: { onboarding: boolean },
): Promise<SaveGeographiesResult | undefined> {
  const lang = await requestLang();
  const t = workforceGeographiesMessages(lang);
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return { message: errorMessages(lang).genericFailure };
  if (!(await isReleased("release_partner_directories"))) return { message: t.releaseOff };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "admin", {
    mfa: false,
    hideFromOutsiders: true,
    partner: true,
  });
  const type = partnerTypeSchema.parse(organization.type);
  const parsed = geographiesSchema(type, lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_organization_geographies", {
    p_org: organization.id,
    p_sources_from: parsed.data.sourcesFrom,
    p_serves_market: parsed.data.servesMarket,
  });
  if (error) {
    if (error.message === "CHARA_LIMIT_REACHED") {
      await recordLimitPrompt(organization.id, error.details);
      return { errors: { servesMarket: limitRefusalMessage(error.details, type, lang) } };
    }
    if (error.message === "CHARA_INVALID_INPUT" && error.details === "country_code") return { message: t.countriesFromList };
    if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_suspended") return { message: t.suspended };
    if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.releaseOff };
    console.error("Saving the countries failed", { code: error.code, message: error.message });
    return { message: errorMessages(lang).genericFailure };
  }
  if (onboarding) redirect(onboardingPath(lang));
  // The countries are saved whatever the prompt read answers; without it the page simply shows no prompt.
  const licencePrompts = await getLicenceRequiredDestinations(organization.id).catch(() => []);
  return { saved: true, licencePrompts };
}
