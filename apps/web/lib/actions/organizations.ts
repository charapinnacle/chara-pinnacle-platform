"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { refreshAppShell } from "@/lib/app/refresh-shell";
import { requireOrgRole, requireUser } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { orgActionMessages } from "@/lib/i18n/messages/company/org-actions";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { mfaPath, onboardingPath, organizationProfilePath, partnerStepPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import {
  OTHER_INDUSTRY,
  createdOrganizationSchema,
  organizationInputSchema,
  profileSchema,
  partnerOrganizationInputSchema,
  updatedOrganizationSchema,
  type OrganizationFormInput,
  type OrganizationProfileInput,
  type PartnerOrganizationFormInput,
} from "@/lib/validation/organization";
import { fieldErrors, partnerTypeSchema, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

export type CreateOrganizationResult = {
  errors?: FieldErrors;
  message?: string;
  duplicateLegalName?: true;
};

const fieldByConstraint: Record<string, keyof OrganizationFormInput | keyof OrganizationProfileInput> = {
  legal_name: "legalName",
  based_in_country: "country",
  organizations_legal_name_check: "legalName",
  organizations_display_name_check: "displayName",
  industry_code: "industry",
  organizations_industry_code_fkey: "industry",
  industry_other: "industryOther",
  organizations_industry_other_check: "industryOther",
  organizations_industry_other_with_other: "industryOther",
  organizations_based_in_country_fkey: "country",
  organizations_website_check: "website",
  organizations_description_check: "description",
  description: "description",
  legal_entity_identifier: "identifier",
  legal_entity_identifier_kind: "identifierKind",
};

function refusal(error: PostgrestError, lang: Locale): CreateOrganizationResult {
  if (error.message === "CHARA_LIMIT_REACHED") return { message: orgActionMessages(lang).organizationLimitReached };
  const constraint =
    error.message === "CHARA_INVALID_INPUT"
      ? error.details
      : /constraint "([^"]+)"/.exec(error.message)?.[1];
  const field = constraint ? fieldByConstraint[constraint] : undefined;
  if (field) return { errors: { [field]: orgActionMessages(lang).checkValue } };
  console.error("Saving the organization failed", { code: error.code, message: error.message });
  return { message: errorMessages(lang).genericFailure };
}

export async function createOrganization(
  input: OrganizationFormInput,
): Promise<CreateOrganizationResult | undefined> {
  const lang = await requestLang();
  await requireUser(lang);
  const parsed = organizationInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const organization = parsed.data;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("create_organization", {
    p_type: organization.type,
    p_legal_name: organization.legalName,
    p_display_name: organization.displayName,
    p_based_in_country: organization.country,
    p_industry_code: organization.industry,
    p_industry_other: organization.industryOther ?? undefined,
    p_website: organization.website ?? undefined,
    p_identifier: organization.identifier ?? undefined,
    p_identifier_kind: organization.identifierKind ?? undefined,
  });
  if (error) return refusal(error, lang);

  const created = createdOrganizationSchema.parse(data);
  if (created.duplicate_legal_name) return { duplicateLegalName: true };
  refreshAppShell();
  redirect(onboardingPath(lang, "security"));
}

// The Company step of a recruitment or staffing company (FR-J1). The type is the one the person chose at sign-up, read
// from the profile, never from the form, so it cannot be changed here; the database checks it again.
export async function createPartnerOrganization(
  input: PartnerOrganizationFormInput,
): Promise<CreateOrganizationResult | undefined> {
  const lang = await requestLang();
  const user = await requireUser(lang);
  const type = partnerTypeSchema.safeParse(user.intendedOrganizationType);
  if (!type.success) return { message: errorMessages(lang).genericFailure };
  const parsed = partnerOrganizationInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const organization = parsed.data;

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("create_organization", {
    p_type: type.data,
    p_legal_name: organization.legalName,
    p_display_name: organization.displayName,
    p_based_in_country: organization.country,
    p_industry_code: organization.industry,
    p_website: organization.website ?? undefined,
    p_identifier: organization.identifier,
    p_identifier_kind: organization.identifierKind,
    p_description: organization.description ?? undefined,
  });
  if (error) {
    if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_type_not_available") {
      return { message: orgActionMessages(lang).partnerTypeUnavailable };
    }
    return refusal(error, lang);
  }

  const created = createdOrganizationSchema.parse(data);
  if (created.duplicate_legal_name) return { duplicateLegalName: true };
  refreshAppShell();
  redirect(onboardingPath(lang));
}

type UpdateOrganizationResult = CreateOrganizationResult & ({ saved?: undefined } | { saved: true; displayName: string });

// The organization comes from the slug in the address, checked against the caller's membership and role; the function
// checks the role, two-step verification and the lock of the legal name again in the database. A recruitment or staffing
// company corrects its details on the company step of onboarding (FR-J1) and, once listed, on its profile page like an
// employer.
export async function updateOrganizationProfile(
  slug: string,
  input: OrganizationProfileInput,
): Promise<UpdateOrganizationResult> {
  const lang = await requestLang();
  const t = orgActionMessages(lang);
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return { message: errorMessages(lang).genericFailure };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "admin", {
    hideFromOutsiders: true,
    partner: "either",
  });
  const parsed = profileSchema(organization.type !== "employer", lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("update_organization_profile", {
    p_org: organization.id,
    p_legal_name: parsed.data.legalName,
    p_display_name: parsed.data.displayName,
    p_based_in_country: parsed.data.country,
    p_industry_code: parsed.data.industry,
    p_industry_other: parsed.data.industry === OTHER_INDUSTRY ? parsed.data.industryOther : undefined,
    p_website: parsed.data.website,
    p_description: parsed.data.description,
  });
  const { error: cityError } = error
    ? { error: null }
    : await supabase.rpc("set_organization_city", { p_org: organization.id, p_city: parsed.data.city });
  if (cityError) return refusal(cityError, lang);
  if (error) {
    const path =
      organization.type === "employer" ? organizationProfilePath(lang, parsedSlug.data) : partnerStepPath(lang, "company");
    if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") redirect(mfaPath(lang, path));
    if (error.message === "CHARA_FORBIDDEN" && error.details === "legal_name_locked") {
      return { errors: { legalName: t.legalNameLocked } };
    }
    if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_suspended") return { message: t.profileSuspended };
    return refusal(error, lang);
  }

  const updated = updatedOrganizationSchema.parse(data);
  refreshAppShell();
  return {
    saved: true,
    displayName: updated.display_name,
    ...(updated.duplicate_legal_name ? { duplicateLegalName: true } : {}),
  };
}
