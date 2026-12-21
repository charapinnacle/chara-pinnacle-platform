import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";

export const MAX_TOTP_FACTORS = 2;

// Authenticator apps show the code in two groups of three, so a pasted "123 456" is the same code.
const totpCodeSchema = byLang((lang) => {
  const message = authErrorMessages(lang).enterCode;
  return z
    .string({ error: message })
    .transform((value) => value.replace(/\s/g, ""))
    .pipe(z.string().regex(/^\d{6}$/, { error: message }));
});

const factorNameSchema = byLang((lang) => {
  const t = authErrorMessages(lang);
  return z
    .string({ error: t.enterDeviceName })
    .trim()
    .min(1, { error: t.enterDeviceName })
    .max(32, { error: t.deviceNameTooLong });
});

export const challengeSchema = byLang((lang) => z.object({ code: totpCodeSchema(lang) }));
export const codeFormSchema = byLang((lang) => challengeSchema(lang).extend({ factorId: z.uuid() }));
export const enrolmentStartSchema = byLang((lang) => z.object({ name: factorNameSchema(lang) }));

const nextSchema = z.string().max(2048).optional().catch(undefined);
export const codeInputSchema = byLang((lang) => codeFormSchema(lang).extend({ next: nextSchema }));

export type CodeFormInput = z.input<ReturnType<typeof codeFormSchema>>;
export type CodeInput = z.input<ReturnType<typeof codeInputSchema>>;
export type EnrolmentStartInput = z.input<ReturnType<typeof enrolmentStartSchema>>;
