import * as z from "zod";

export const identifierKindOptions = [
  { value: "registration_number", label: "Company registration number" },
  { value: "vat_number", label: "VAT number" },
  { value: "other", label: "Other legal-entity identifier" },
] as const;

const identifierKindValues: readonly string[] = identifierKindOptions.map((option) => option.value);

export const identifierKindLabels: Record<string, string> = Object.fromEntries(
  identifierKindOptions.map((option) => [option.value, option.label]),
);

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

// The company details of the registration form and of the profile page; every value stays a string, so the forms can use
// the schemas as their resolvers.
const companyFields = {
  legalName: z
    .string({ error: "Enter the legal name of your company." })
    .trim()
    .min(2, { error: "Legal name must be at least 2 characters." })
    .max(200, { error: "Legal name must be 200 characters or fewer." }),
  displayName: z
    .string()
    .trim()
    .max(200, { error: "Display name must be 200 characters or fewer." }),
  country: z
    .string({ error: "Choose the country of your company." })
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}$/, { error: "Choose the country of your company." }),
  industry: z
    .string({ error: "Choose the industry of your company." })
    .trim()
    .toUpperCase()
    .min(1, { error: "Choose the industry of your company." }),
  industryOther: z
    .string()
    .trim()
    .max(80, { error: "Industry must be 80 characters or fewer." })
    .refine((value) => !/\p{Cc}/u.test(value), { error: "Industry cannot contain control characters." }),
  website: z
    .string()
    .trim()
    .refine((value) => value === "" || isWebAddress(value), {
      error: "Enter a web address that starts with http:// or https://.",
    }),
};

const identifierFields = {
  identifierKind: z
    .string()
    .trim()
    .refine((value) => value === "" || identifierKindValues.includes(value), {
      error: "Choose the type of identifier.",
    }),
  identifier: z
    .string()
    .trim()
    .max(64, { error: "Identifier must be 64 characters or fewer." }),
};

type IdentifierValues = { identifier: string; identifierKind: string };

function checkIdentifier(context: z.core.ParsePayload<IdentifierValues>): void {
  const { identifier, identifierKind } = context.value;
  if (identifier === "") return;
  if (identifierKind === "") {
    context.issues.push({
      code: "custom",
      input: identifierKind,
      path: ["identifierKind"],
      message: "Choose the type of identifier.",
    });
  }
  if (!/^[A-Z0-9]{4,32}$/.test(normalizeIdentifier(identifier))) {
    context.issues.push({
      code: "custom",
      input: identifier,
      path: ["identifier"],
      message: "Enter 4 to 32 letters or digits; spaces, dots, hyphens and slashes are ignored.",
    });
  }
}

function checkIndustryOther(context: z.core.ParsePayload<{ industry: string; industryOther: string }>): void {
  const { industry, industryOther } = context.value;
  if (industry === OTHER_INDUSTRY && industryOther.length < 2) {
    context.issues.push({
      code: "custom",
      input: industryOther,
      path: ["industryOther"],
      message: "Describe your industry in a few words.",
    });
  }
}

export const organizationFormSchema = z
  .object({ ...companyFields, ...identifierFields })
  .check(checkIdentifier, checkIndustryOther);

export const organizationInputSchema = organizationFormSchema.transform((value) => ({
  type: "employer" as const,
  legalName: value.legalName,
  displayName: value.displayName === "" ? value.legalName : value.displayName,
  country: value.country,
  industry: value.industry,
  industryOther: value.industry === OTHER_INDUSTRY ? value.industryOther : null,
  website: value.website === "" ? null : value.website,
  identifier: value.identifier === "" ? null : normalizeIdentifier(value.identifier),
  identifierKind: value.identifier === "" ? null : value.identifierKind,
}));

export type OrganizationFormInput = z.input<typeof organizationFormSchema>;

// Plain text keeps its tabs and line breaks; any other control character is refused.
function hasControlCharacter(value: string): boolean {
  return [...value].some((character) => {
    const code = character.charCodeAt(0);
    return (code < 32 && character !== "\t" && character !== "\n" && character !== "\r") || code === 127;
  });
}

const descriptionField = z
  .string()
  .trim()
  .max(DESCRIPTION_MAX_CHARS, { error: `The description can have at most ${DESCRIPTION_MAX_CHARS} characters.` })
  .refine((value) => !hasControlCharacter(value), { error: "Remove the control characters from the description." });

// A partner's description is required: employers and staff read it to know the company.
const partnerDescriptionField = descriptionField.refine((value) => value.length >= PARTNER_DESCRIPTION_MIN_CHARS, {
  error: `Describe your company in at least ${PARTNER_DESCRIPTION_MIN_CHARS} characters.`,
});

// A partner has no industry of its own: the industries it serves are asked in What you offer. The field stays in the
// values, empty, so the forms share one shape with the employer's.
const noIndustry = { industry: z.string() };

// The Company step of a recruitment or staffing company (FR-J1): the identifier is required, because staff check it before
// the partner is listed, and the description is required. The type is not a field: it is the one chosen at sign-up.
export const partnerOrganizationFormSchema = z
  .object({ ...companyFields, ...noIndustry, ...identifierFields, description: partnerDescriptionField })
  .check((context) => {
    if (context.value.identifier === "") {
      context.issues.push({
        code: "custom",
        input: context.value.identifier,
        path: ["identifier"],
        message: "Enter the registration number, VAT number or other identifier of your company.",
      });
    }
    checkIdentifier(context);
  });

export type PartnerOrganizationFormInput = z.input<typeof partnerOrganizationFormSchema>;

// The resolver of the Company step form, which holds the description for both: an employer's form has no such field, so
// its value stays empty and is not sent.
export function companyStepSchema(partner: boolean): z.ZodType<PartnerOrganizationFormInput, PartnerOrganizationFormInput> {
  return partner
    ? partnerOrganizationFormSchema
    : z.object({ ...companyFields, ...identifierFields, description: z.string() }).check(checkIdentifier, checkIndustryOther);
}

export const partnerOrganizationInputSchema = partnerOrganizationFormSchema.transform((value) => ({
  legalName: value.legalName,
  displayName: value.displayName === "" ? value.legalName : value.displayName,
  country: value.country,
  industry: value.industry,
  website: value.website === "" ? null : value.website,
  identifier: normalizeIdentifier(value.identifier),
  identifierKind: value.identifierKind,
  description: value.description === "" ? null : value.description,
}));

// Optional, as typed or picked from the suggestions of the country; the database refuses the same.
const cityField = z
  .string()
  .trim()
  .max(100, { error: "City must be 100 characters or fewer." })
  .refine((value) => !/\p{Cc}/u.test(value), { error: "City cannot contain control characters." });

// The profile page edits the company details; the identifier keeps its own owner-only form on the billing page.
export const organizationProfileSchema = z
  .object({
    ...companyFields,
    city: cityField,
    description: descriptionField,
  })
  .check(checkIndustryOther);

export const partnerProfileSchema = z.object({
  ...companyFields,
  city: cityField,
  ...noIndustry,
  description: partnerDescriptionField,
});

export function profileSchema(partner: boolean) {
  return partner ? partnerProfileSchema : organizationProfileSchema;
}

export type OrganizationProfileInput = z.input<typeof organizationProfileSchema>;

export const updatedOrganizationSchema = z.object({
  display_name: z.string(),
  duplicate_legal_name: z.boolean(),
});

export const createdOrganizationSchema = z.object({
  organization_id: z.uuid(),
  slug: z.string(),
  duplicate_legal_name: z.boolean(),
});
