import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { billingFormsMessages } from "@/lib/i18n/messages/company/billing-forms";
import { identifierKindOptions, normalizeIdentifier } from "@/lib/validation/organization";
import { slugSchema } from "@/lib/validation/team";

const VAT_ID = /^[A-Z]{2}[A-Z0-9]{6,12}$/;
const REGISTRATION_NUMBER = /^[A-Z0-9]{4,32}$/;
const MAX_FIELD = 64;

export const checkoutFormSchema = byLang((lang) => {
  const t = billingFormsMessages(lang).errors;
  return z
    .object({
      billingCountry: z
        .string()
        .trim()
        .toUpperCase()
        .regex(/^[A-Z]{2}$/, { error: t.chooseBillingCountry }),
      vatId: z.string().trim().max(MAX_FIELD, { error: t.badVatId }),
      registrationNumber: z.string().trim().max(MAX_FIELD, { error: t.badRegistrationNumber }),
      termsAccepted: z.boolean().refine((accepted) => accepted, { error: t.acceptTerms }),
    })
    .check((context) => {
      const vatId = normalizeIdentifier(context.value.vatId);
      const registrationNumber = normalizeIdentifier(context.value.registrationNumber);
      const issue = (path: "vatId" | "registrationNumber", message: string) =>
        context.issues.push({ code: "custom", input: context.value[path], path: [path], message });
      if (vatId === "" && registrationNumber === "") {
        issue("vatId", t.missingIdentifier);
        issue("registrationNumber", t.missingIdentifier);
        return;
      }
      if (vatId !== "" && !VAT_ID.test(vatId)) issue("vatId", t.badVatId);
      if (registrationNumber !== "" && !REGISTRATION_NUMBER.test(registrationNumber)) {
        issue("registrationNumber", t.badRegistrationNumber);
      }
    });
});

export type CheckoutFormInput = z.input<ReturnType<typeof checkoutFormSchema>>;

export const planCodeSchema = z.string().regex(/^[a-z][a-z0-9]*(_[a-z0-9]+)*$/).max(64);

// What the page adds to the form: the terms version and the trial length that were shown, which the database checks.
export const checkoutInputSchema = byLang((lang) =>
  z.object({
    slug: slugSchema,
    planCode: planCodeSchema,
    billingCountry: checkoutFormSchema(lang).shape.billingCountry,
    vatId: z.string().trim().max(MAX_FIELD),
    registrationNumber: z.string().trim().max(MAX_FIELD),
    termsVersion: z.number().int().min(0).max(1_000_000),
    disclosedTrialDays: z.number().int().min(0).max(365),
  }),
);

export type CheckoutInput = z.input<ReturnType<typeof checkoutInputSchema>>;

export const legalEntityFormSchema = byLang((lang) => {
  const t = billingFormsMessages(lang).errors;
  return z
    .object({
      identifier: z.string().trim().max(MAX_FIELD, { error: t.badRegistrationNumber }),
      identifierKind: z.string().refine((kind) => identifierKindOptions.some((option) => option.value === kind), {
        error: t.chooseIdentifierKind,
      }),
    })
    .check((context) => {
      if (!REGISTRATION_NUMBER.test(normalizeIdentifier(context.value.identifier))) {
        context.issues.push({
          code: "custom",
          input: context.value.identifier,
          path: ["identifier"],
          message: t.badRegistrationNumber,
        });
      }
    });
});

export type LegalEntityFormInput = z.input<ReturnType<typeof legalEntityFormSchema>>;
