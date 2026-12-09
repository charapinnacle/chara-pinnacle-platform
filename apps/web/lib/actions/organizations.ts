"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { GENERIC_FAILURE } from "@/lib/auth-errors";
import { refreshAppShell } from "@/lib/app/refresh-shell";
import { requireOrgRole, requireUser } from "@/lib/dal/session";
import { defaultLocale } from "@/lib/i18n/locale";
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

const LIMIT_REACHED = "You have reached the number of organisations one account can own.";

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

function refusal(error: PostgrestError): CreateOrganizationResult {
  if (error.message === "CHARA_LIMIT_REACHED") return { message: LIMIT_REACHED };
  const constraint =
    error.message === "CHARA_INVALID_INPUT"
      ? error.details
      : /constraint "([^"]+)"/.exec(error.message)?.[1];
  const field = constraint ? fieldByConstraint[constraint] : undefined;
  if (field) return { errors: { [field]: "Check this value." } };
  console.error("Saving the organization failed", { code: error.code, message: error.message });
  return { message: GENERIC_FAILURE };
}

export async function createOrganization(
  input: OrganizationFormInput,
): Promise<CreateOrganizationResult | undefined> {
  await requireUser(defaultLocale);
  const parsed = organizationInputSchema.safeParse(input);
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
  if (error) return refusal(error);

  const created = createdOrganizationSchema.parse(data);
  if (created.duplicate_legal_name) return { duplicateLegalName: true };
  refreshAppShell();
  redirect(onboardingPath(defaultLocale, "security"));
}

const PARTNER_TYPE_UNAVAILABLE = "Registration for recruitment and staffing companies is not open at the moment.";

// The Company step of a recruitment or staffing company (FR-J1). The type is the one the person chose at sign-up, read
// from the profile, never from the form, so it cannot be changed here; the database checks it again.
export async function createPartnerOrganization(
  input: PartnerOrganizationFormInput,
): Promise<CreateOrganizationResult | undefined> {
  const user = await requireUser(defaultLocale);
  const type = partnerTypeSchema.safeParse(user.intendedOrganizationType);
  if (!type.success) return { message: GENERIC_FAILURE };
  const parsed = partnerOrganizationInputSchema.safeParse(input);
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
      return { message: PARTNER_TYPE_UNAVAILABLE };
    }
    return refusal(error);
  }

  const created = createdOrganizationSchema.parse(data);
  if (created.duplicate_legal_name) return { duplicateLegalName: true };
  refreshAppShell();
  redirect(onboardingPath(defaultLocale));
}

type UpdateOrganizationResult = CreateOrganizationResult & ({ saved?: undefined } | { saved: true; displayName: string });

const LEGAL_NAME_LOCKED = "The legal name cannot be changed once a payment has been started for the company.";
const SUSPENDED = "This organisation is suspended, so its profile cannot be changed.";

// The organization comes from the slug in the address, checked against the caller's membership and role; the function
// checks the role, two-step verification and the lock of the legal name again in the database. A recruitment or staffing
// company corrects its details on the company step of onboarding (FR-J1) and, once listed, on its profile page like an
// employer.
export async function updateOrganizationProfile(
  slug: string,
  input: OrganizationProfileInput,
): Promise<UpdateOrganizationResult> {
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return { message: GENERIC_FAILURE };
  const { organization } = await requireOrgRole(defaultLocale, parsedSlug.data, "admin", {
    hideFromOutsiders: true,
    partner: "either",
  });
  const parsed = profileSchema(organization.type !== "employer").safeParse(input);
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
  if (cityError) return refusal(cityError);
  if (error) {
    const path =
      organization.type === "employer"
        ? organizationProfilePath(defaultLocale, parsedSlug.data)
        : partnerStepPath(defaultLocale, "company");
    if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") redirect(mfaPath(defaultLocale, path));
    if (error.message === "CHARA_FORBIDDEN" && error.details === "legal_name_locked") {
      return { errors: { legalName: LEGAL_NAME_LOCKED } };
    }
    if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_suspended") return { message: SUSPENDED };
    return refusal(error);
  }

  const updated = updatedOrganizationSchema.parse(data);
  refreshAppShell();
  return {
    saved: true,
    displayName: updated.display_name,
    ...(updated.duplicate_legal_name ? { duplicateLegalName: true } : {}),
  };
}
