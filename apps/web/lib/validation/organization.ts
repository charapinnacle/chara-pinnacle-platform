import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { orgValidationMessages } from "@/lib/i18n/messages/company/org-validation";

export const identifierKindOptions = [
  { value: "registration_number", label: "Company registration number" },
  { value: "vat_number", label: "VAT number" },
  { value: "other", label: "Other legal-entity identifier" },
] as const;

const identifierKindValues: readonly string[] = identifierKindOptions.map((option) => option.value);

// The identifier kinds in the page's language, for the select of a form.
export const identifierKindOptionsIn = byLang((lang) => {
  const labels = orgValidationMessages(lang).identifierKinds;
  return identifierKindOptions.map(({ value }) => ({ value, label: labels[value] }));
});

// The name of a stored identifier kind in the page's language; an unknown kind is undefined.
export function identifierKindLabelIn(kind: string, lang: string): string | undefined {
  return identifierKindOptionsIn(lang).find((option) => option.value === kind)?.label;
}

const MAX_WEBSITE_LENGTH = 2048;

// The same limit as the check constraint of organizations.description.
export const DESCRIPTION_MAX_CHARS = 2000;

// A recruitment or staffing company describes itself in at least this many characters (the database checks it too).
export const PARTNER_DESCRIPTION_MIN_CHARS = 50;

// The code of Other in public.industries: the company then names its industry in its own words (organizations.industry_other).
export const OTHER_INDUSTRY = "Z";

export function normalizeIdentifier(value: string): string {
  return value.replace(/[\s.\-/]/g, "").toUpperCase();
}

function isWebAddress(value: string): boolean {
  if (value.length > MAX_WEBSITE_LENGTH || !/^https?:\/\/[^/?#\s]/i.test(value) || /\s/.test(value)) return false;
  try {
    return new URL(value).hostname !== "";
  } catch {
    return false;
  }
}

// Plain text keeps its tabs and line breaks; any other control character is refused.
function hasControlCharacter(value: string): boolean {
  return [...value].some((character) => {
    const code = character.charCodeAt(0);
    return (code < 32 && character !== "\t" && character !== "\n" && character !== "\r") || code === 127;
  });
}

type IdentifierValues = { identifier: string; identifierKind: string };

// The company details of the registration form and of the profile page, with their refusals in the page's language; every
// value stays a string, so the forms can use the schemas as their resolvers.
const fields = byLang((lang) => {
  const t = orgValidationMessages(lang);
  const companyFields = {
    legalName: z
      .string({ error: t.enterLegalName })
      .trim()
      .min(2, { error: t.legalNameTooShort })
      .max(200, { error: t.legalNameTooLong }),
    displayName: z
      .string()
      .trim()
      .max(200, { error: t.displayNameTooLong }),
    country: z
      .string({ error: t.chooseCountry })
      .trim()
      .toUpperCase()
      .regex(/^[A-Z]{2}$/, { error: t.chooseCountry }),
    industry: z
      .string({ error: t.chooseIndustry })
      .trim()
      .toUpperCase()
      .min(1, { error: t.chooseIndustry }),
    industryOther: z
      .string()
      .trim()
      .max(80, { error: t.industryTooLong })
      .refine((value) => !/\p{Cc}/u.test(value), { error: t.industryControl }),
    website: z
      .string()
      .trim()
      .refine((value) => value === "" || isWebAddress(value), { error: t.websiteInvalid }),
  };

  const identifierFields = {
    identifierKind: z
      .string()
      .trim()
      .refine((value) => value === "" || identifierKindValues.includes(value), { error: t.chooseIdentifierKind }),
    identifier: z
      .string()
      .trim()
      .max(64, { error: t.identifierTooLong }),
  };

  function checkIdentifier(context: z.core.ParsePayload<IdentifierValues>): void {
    const { identifier, identifierKind } = context.value;
    if (identifier === "") return;
    if (identifierKind === "") {
      context.issues.push({ code: "custom", input: identifierKind, path: ["identifierKind"], message: t.chooseIdentifierKind });
    }
    if (!/^[A-Z0-9]{4,32}$/.test(normalizeIdentifier(identifier))) {
      context.issues.push({ code: "custom", input: identifier, path: ["identifier"], message: t.identifierFormat });
    }
  }

  function checkIndustryOther(context: z.core.ParsePayload<{ industry: string; industryOther: string }>): void {
    const { industry, industryOther } = context.value;
    if (industry === OTHER_INDUSTRY && industryOther.length < 2) {
      context.issues.push({ code: "custom", input: industryOther, path: ["industryOther"], message: t.describeIndustry });
    }
  }

  const descriptionField = z
    .string()
    .trim()
    .max(DESCRIPTION_MAX_CHARS, { error: t.descriptionTooLong(DESCRIPTION_MAX_CHARS) })
    .refine((value) => !hasControlCharacter(value), { error: t.descriptionControl });

  // A partner's description is required: employers and staff read it to know the company.
  const partnerDescriptionField = descriptionField.refine((value) => value.length >= PARTNER_DESCRIPTION_MIN_CHARS, {
    error: t.descriptionTooShort(PARTNER_DESCRIPTION_MIN_CHARS),
  });

  // Optional, as typed or picked from the suggestions of the country; the database refuses the same.
  const cityField = z
    .string()
    .trim()
    .max(100, { error: t.cityTooLong })
    .refine((value) => !/\p{Cc}/u.test(value), { error: t.cityControl });

  return {
    companyFields,
    identifierFields,
    checkIdentifier,
    checkIndustryOther,
    descriptionField,
    partnerDescriptionField,
    cityField,
    enterIdentifier: t.enterIdentifier,
  };
});

const organizationFormSchema = byLang((lang) => {
  const { companyFields, identifierFields, checkIdentifier, checkIndustryOther } = fields(lang);
  return z.object({ ...companyFields, ...identifierFields }).check(checkIdentifier, checkIndustryOther);
});

export const organizationInputSchema = byLang((lang) =>
  organizationFormSchema(lang).transform((value) => ({
    type: "employer" as const,
    legalName: value.legalName,
    displayName: value.displayName === "" ? value.legalName : value.displayName,
    country: value.country,
    industry: value.industry,
    industryOther: value.industry === OTHER_INDUSTRY ? value.industryOther : null,
    website: value.website === "" ? null : value.website,
    identifier: value.identifier === "" ? null : normalizeIdentifier(value.identifier),
    identifierKind: value.identifier === "" ? null : value.identifierKind,
  })),
);

export type OrganizationFormInput = z.input<ReturnType<typeof organizationFormSchema>>;

// A partner has no industry of its own: the industries it serves are asked in What you offer. The field stays in the
// values, empty, so the forms share one shape with the employer's.
const noIndustry = { industry: z.string() };

// The Company step of a recruitment or staffing company (FR-J1): the identifier is required, because staff check it before
// the partner is listed, and the description is required. The type is not a field: it is the one chosen at sign-up.
const partnerOrganizationFormSchema = byLang((lang) => {
  const { companyFields, identifierFields, checkIdentifier, partnerDescriptionField, enterIdentifier } = fields(lang);
  return z
    .object({ ...companyFields, ...noIndustry, ...identifierFields, description: partnerDescriptionField })
    .check((context) => {
      if (context.value.identifier === "") {
        context.issues.push({ code: "custom", input: context.value.identifier, path: ["identifier"], message: enterIdentifier });
      }
      checkIdentifier(context);
    });
});

export type PartnerOrganizationFormInput = z.input<ReturnType<typeof partnerOrganizationFormSchema>>;

const employerStepSchema = byLang((lang) => {
  const { companyFields, identifierFields, checkIdentifier, checkIndustryOther } = fields(lang);
  return z.object({ ...companyFields, ...identifierFields, description: z.string() }).check(checkIdentifier, checkIndustryOther);
});

// The resolver of the Company step form, which holds the description for both: an employer's form has no such field, so
// its value stays empty and is not sent.
export function companyStepSchema(partner: boolean, lang: string): z.ZodType<PartnerOrganizationFormInput, PartnerOrganizationFormInput> {
  return partner ? partnerOrganizationFormSchema(lang) : employerStepSchema(lang);
}

export const partnerOrganizationInputSchema = byLang((lang) =>
  partnerOrganizationFormSchema(lang).transform((value) => ({
    legalName: value.legalName,
    displayName: value.displayName === "" ? value.legalName : value.displayName,
    country: value.country,
    industry: value.industry,
    website: value.website === "" ? null : value.website,
    identifier: normalizeIdentifier(value.identifier),
    identifierKind: value.identifierKind,
    description: value.description === "" ? null : value.description,
  })),
);

// The profile page edits the company details; the identifier keeps its own owner-only form on the billing page.
export const organizationProfileSchema = byLang((lang) => {
  const { companyFields, cityField, descriptionField, checkIndustryOther } = fields(lang);
  return z.object({ ...companyFields, city: cityField, description: descriptionField }).check(checkIndustryOther);
});

const partnerProfileSchema = byLang((lang) => {
  const { companyFields, cityField, partnerDescriptionField } = fields(lang);
  return z.object({ ...companyFields, city: cityField, ...noIndustry, description: partnerDescriptionField });
});

export function profileSchema(partner: boolean, lang: string) {
  return partner ? partnerProfileSchema(lang) : organizationProfileSchema(lang);
}

export type OrganizationProfileInput = z.input<ReturnType<typeof organizationProfileSchema>>;

export const updatedOrganizationSchema = z.object({
  display_name: z.string(),
  duplicate_legal_name: z.boolean(),
});

export const createdOrganizationSchema = z.object({
  organization_id: z.uuid(),
  slug: z.string(),
  duplicate_legal_name: z.boolean(),
});
