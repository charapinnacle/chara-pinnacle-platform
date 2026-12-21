import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";
import { confirmTokenSchema, emailSchemaIn, passwordSchema } from "@/lib/validation/sign-up";

// New passwords are capped at 72 bytes, so a longer entry cannot be anyone's password.
const PASSWORD_MAX = 72;

export const loginSchema = byLang((lang) => {
  const t = authErrorMessages(lang);
  return z.object({
    email: emailSchemaIn(lang),
    password: z
      .string({ error: t.enterYourPassword })
      .min(1, { error: t.enterYourPassword })
      .max(PASSWORD_MAX, { error: t.invalidCredentials }),
  });
});

export const loginInputSchema = byLang((lang) =>
  loginSchema(lang).extend({
    next: z.string().max(2048).optional().catch(undefined),
  }),
);

export const forgotPasswordSchema = byLang((lang) => z.object({ email: emailSchemaIn(lang) }));

export const resetPasswordFormSchema = byLang((lang) => z.object({ password: passwordSchema(lang), code: z.string() }));

export const resetPasswordInputSchema = byLang((lang) =>
  z.object({
    tokenHash: confirmTokenSchema,
    password: passwordSchema(lang),
    code: z
      .string()
      .regex(/^\d{6}$/, { error: authErrorMessages(lang).enterCode })
      .optional(),
  }),
);

export type LoginFormInput = z.input<ReturnType<typeof loginSchema>>;
export type LoginInput = z.input<ReturnType<typeof loginInputSchema>>;
export type ForgotPasswordInput = z.input<ReturnType<typeof forgotPasswordSchema>>;
export type ResetPasswordFormInput = z.input<ReturnType<typeof resetPasswordFormSchema>>;
export type ResetPasswordInput = z.input<ReturnType<typeof resetPasswordInputSchema>>;
