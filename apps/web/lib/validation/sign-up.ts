import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import type { Locale } from "@/lib/i18n/locale";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";
import { consentEntriesSchema, type LegalDocumentSummary } from "@/lib/validation/consents";

export const PASSWORD_MIN_LENGTH = 12;
const MAX_PASSWORD_BYTES = 72;

export const accountKindSchema = z.enum(["worker", "company"]);

export const partnerTypeSchema = z.enum(["recruitment_company", "staffing_company"]);

export type PartnerType = z.infer<typeof partnerTypeSchema>;

// The choice of the sign-up form (FR-J1): the account kind, or a partner type, which is a company account of that type.
export const accountChoiceSchema = z.enum([...accountKindSchema.options, ...partnerTypeSchema.options]);

export type AccountChoice = z.infer<typeof accountChoiceSchema>;

// The documents of each choice the sign-up form offers; the partner types are present only while release 2a is on.
export type SignUpDocuments = Record<z.infer<typeof accountKindSchema>, LegalDocumentSummary[]> &
  Partial<Record<PartnerType, LegalDocumentSummary[]>>;

export function splitAccountChoice(choice: AccountChoice): {
  kind: z.infer<typeof accountKindSchema>;
  organizationType?: PartnerType;
} {
  return choice === "worker" || choice === "company" ? { kind: choice } : { kind: "company", organizationType: choice };
}

// An email address field, with its messages in the page's language.
export const emailSchemaIn = byLang((lang) => {
  const t = errorMessages(lang);
  return z
    .string({ error: t.enterEmail })
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: t.invalidEmail }).max(254, { error: t.emailTooLong }));
});

export const passwordSchema = byLang((lang) => {
  const t = authErrorMessages(lang);
  return z
    .string({ error: t.enterPassword })
    .min(PASSWORD_MIN_LENGTH, { error: t.passwordTooShort(PASSWORD_MIN_LENGTH) })
    .refine((value) => new TextEncoder().encode(value).length <= MAX_PASSWORD_BYTES, { error: t.passwordTooLong });
});

const signUpSchema = byLang((lang) =>
  z.object({
    kind: z.enum(accountKindSchema.options, { error: authErrorMessages(lang).chooseKind }),
    email: emailSchemaIn(lang),
    password: passwordSchema(lang),
  }),
);

export const signUpInputSchema = byLang((lang) =>
  signUpSchema(lang).extend({
    kind: z.enum(accountChoiceSchema.options, { error: authErrorMessages(lang).chooseAccountType }),
    consents: consentEntriesSchema,
  }),
);

export const confirmTokenSchema = z.string().regex(/^[A-Za-z0-9_-]{1,200}$/);

export const resendSchema = byLang((lang) => z.object({ email: emailSchemaIn(lang) }));

// With the partner choices on offer the form asks for an account type; without them it keeps the Phase 1 wording. One box
// accepts every document of the choice; before a choice there is none to accept.
export function signUpFormSchema(documents: readonly LegalDocumentSummary[], partners: boolean, lang: Locale) {
  const t = authErrorMessages(lang);
  const kind: z.ZodType<AccountChoice, AccountChoice> = partners
    ? z.enum(accountChoiceSchema.options, { error: t.chooseAccountType })
    : z.enum(accountKindSchema.options, { error: t.chooseKind });
  const required = consentMessages(lang).agreementRequired;
  const agreed = z.boolean({ error: required }).refine((value) => value || documents.length === 0, { error: required });
  return signUpSchema(lang).extend({ kind, agreed });
}

export type SignUpInput = z.input<ReturnType<typeof signUpInputSchema>>;
export type SignUpFormInput = z.input<ReturnType<typeof signUpFormSchema>>;
export type SignUpFormOutput = z.output<ReturnType<typeof signUpFormSchema>>;
export type FieldErrors = Record<string, string>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    errors[key] ??= issue.message;
  }
  return errors;
}
