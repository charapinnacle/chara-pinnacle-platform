"use server";

import { isAuthWeakPasswordError, type AuthError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { isAddressThrottle, isRateLimit, isWrongCode, logAuthFailure, weakPasswordMessage } from "@/lib/auth-errors";
import { verifyAnyTotp } from "@/lib/dal/mfa";
import { isThrottled } from "@/lib/dal/rate-limit";
import { hasRecoverySession, isRecoveryLinkFresh } from "@/lib/dal/recovery";
import { getCurrentUser } from "@/lib/dal/session";
import { rememberedLang, rememberLang } from "@/lib/i18n/lang-cookie";
import type { Locale } from "@/lib/i18n/locale";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import {
  forgetPendingEmail,
  offerPendingEmailAgain,
  rememberPendingEmail,
  resendPending,
  type ResendAnswer,
} from "@/lib/pending-email";
import { homePath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import {
  forgotPasswordSchema,
  resetPasswordInputSchema,
  type ForgotPasswordInput,
  type ResetPasswordInput,
} from "@/lib/validation/login";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

type Supabase = Awaited<ReturnType<typeof createClient>>;
type RequestResult = { errors?: FieldErrors; message?: string };
type ResetResult = { errors?: FieldErrors; message?: string; needsCode?: true };

export async function requestPasswordReset(input: ForgotPasswordInput): Promise<RequestResult | undefined> {
  const lang = await requestLang();
  const rateLimited = errorMessages(lang).rateLimited;
  const parsed = forgotPasswordSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (await isThrottled("forgot_password")) return { message: rateLimited };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email);
  if (error && isRateLimit(error)) return { message: rateLimited };
  if (error && !isAddressThrottle(error)) logAuthFailure("Password reset request", error);
  // Every other outcome, including an unknown address and the per-address minimum interval,
  // answers alike so the page reveals nothing.
  await rememberPendingEmail("recovery", parsed.data.email);
  await rememberLang(lang);
  redirect(`/${lang}/forgot-password/check-email`);
}

// The Resend button of the page after the request: the address is the one the request kept in its cookie.
export async function resendResetEmail(): Promise<ResendAnswer> {
  return resendPending("recovery", "forgot_password", "/forgot-password", async (email) => {
    const supabase = await createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    return error;
  });
}

// "Use a different address" on the page after the request: back to the form with the address filled in for a minute.
export async function changeRecoveryAddress(): Promise<void> {
  await offerPendingEmailAgain("recovery");
  redirect(`/${await requestLang()}/forgot-password`);
}

async function endOtherSessions(supabase: Supabase): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const { error } = await supabase.auth.signOut({ scope: "others" });
    if (!error) return true;
    logAuthFailure("Sign-out of other sessions", error);
  }
  return false;
}

function updateRefusal(error: AuthError, lang: Locale): ResetResult {
  if (isAuthWeakPasswordError(error)) return { errors: { password: weakPasswordMessage(error, lang) } };
  if (error.code === "same_password") return { errors: { password: authErrorMessages(lang).samePassword } };
  if (error.code === "insufficient_aal") return { needsCode: true };
  if (isRateLimit(error)) return { message: errorMessages(lang).rateLimited };
  logAuthFailure("Password reset", error);
  return { message: errorMessages(lang).genericFailure };
}

function codeRefusal(error: AuthError, lang: Locale): ResetResult {
  if (isWrongCode(error)) return { errors: { code: authErrorMessages(lang).wrongResetCode } };
  if (isRateLimit(error)) return { message: errorMessages(lang).rateLimited };
  logAuthFailure("Authenticator code check", error);
  return { message: errorMessages(lang).genericFailure };
}

// The link is spent here, by a click on the form, never when the page opens (mail scanners open links).
// The form is validated first so a mistyped password does not use the link up; once the link is spent,
// the session it opened carries the retries (a refused password, a missing authenticator code).
export async function resetPassword(input: ResetPasswordInput): Promise<ResetResult | undefined> {
  const lang = await requestLang();
  const parsed = resetPasswordInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { tokenHash, password, code } = parsed.data;
  if (await isThrottled("reset_password")) return { message: errorMessages(lang).rateLimited };

  const supabase = await createClient();
  if (await isRecoveryLinkFresh(tokenHash)) {
    const { error } = await supabase.auth.verifyOtp({ type: "recovery", token_hash: tokenHash });
    if (error) redirect(`/${lang}/reset-password`);
  } else if (!(await hasRecoverySession())) {
    redirect(`/${lang}/reset-password`);
  }

  if (code) {
    const codeError = await verifyAnyTotp(supabase, code);
    if (codeError) return codeRefusal(codeError, lang);
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) return updateRefusal(error, lang);
  await forgetPendingEmail();

  if (!(await endOtherSessions(supabase))) return { message: authErrorMessages(lang).otherSessionsKept };

  // The link of the email is English; the home page opens in the language the reset was asked for in.
  const user = await getCurrentUser();
  redirect(homePath(await rememberedLang(), user?.accountKind ?? null));
}
