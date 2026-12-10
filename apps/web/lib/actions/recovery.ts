"use server";

import { isAuthWeakPasswordError, type AuthError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import {
  GENERIC_FAILURE,
  isAddressThrottle,
  isRateLimit,
  isWrongCode,
  logAuthFailure,
  RATE_LIMITED,
  weakPasswordMessage,
} from "@/lib/auth-errors";
import { verifyAnyTotp } from "@/lib/dal/mfa";
import { isThrottled } from "@/lib/dal/rate-limit";
import { hasRecoverySession, isRecoveryLinkFresh } from "@/lib/dal/recovery";
import { getCurrentUser } from "@/lib/dal/session";
import { defaultLocale } from "@/lib/i18n/locale";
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
type ResetResult = { errors?: FieldErrors; message?: string; needsCode?: true; passkeyId?: string };

const SAME_PASSWORD = "Choose a password different from your current one.";
const WRONG_CODE = "The code is incorrect or has expired.";
const OTHER_SESSIONS_KEPT =
  "Your password was changed, but we could not sign out your other devices. Request a new reset link and change it again to end them.";

export async function requestPasswordReset(input: ForgotPasswordInput): Promise<RequestResult | undefined> {
  const parsed = forgotPasswordSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (await isThrottled("forgot_password")) return { message: RATE_LIMITED };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email);
  if (error && isRateLimit(error)) return { message: RATE_LIMITED };
  if (error && !isAddressThrottle(error)) logAuthFailure("Password reset request", error);
  // Every other outcome, including an unknown address and the per-address minimum interval,
  // answers alike so the page reveals nothing.
  await rememberPendingEmail("recovery", parsed.data.email);
  redirect(`/${defaultLocale}/forgot-password/check-email`);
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
  redirect(`/${defaultLocale}/forgot-password`);
}

async function endOtherSessions(supabase: Supabase): Promise<boolean> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const { error } = await supabase.auth.signOut({ scope: "others" });
    if (!error) return true;
    logAuthFailure("Sign-out of other sessions", error);
  }
  return false;
}

// Auth refuses the change at aal1 once a verified factor exists. The form then asks for a code of an authenticator
// app, or offers the passkey: the browser lifts the session with it and the form is sent again without a code.
async function secondStep(supabase: Supabase): Promise<ResetResult> {
  const { data } = await supabase.auth.mfa.listFactors();
  const passkeyId = data?.webauthn[0]?.id;
  return passkeyId && data.totp.length === 0 ? { passkeyId } : { needsCode: true, passkeyId };
}

function updateRefusal(error: AuthError): ResetResult {
  if (isAuthWeakPasswordError(error)) return { errors: { password: weakPasswordMessage(error) } };
  if (error.code === "same_password") return { errors: { password: SAME_PASSWORD } };
  if (isRateLimit(error)) return { message: RATE_LIMITED };
  logAuthFailure("Password reset", error);
  return { message: GENERIC_FAILURE };
}

function codeRefusal(error: AuthError): ResetResult {
  if (isWrongCode(error)) return { errors: { code: WRONG_CODE } };
  if (isRateLimit(error)) return { message: RATE_LIMITED };
  logAuthFailure("Authenticator code check", error);
  return { message: GENERIC_FAILURE };
}

// The link is spent here, by a click on the form, never when the page opens (mail scanners open links).
// The form is validated first so a mistyped password does not use the link up; once the link is spent,
// the session it opened carries the retries (a refused password, a missing authenticator code).
export async function resetPassword(input: ResetPasswordInput): Promise<ResetResult | undefined> {
  const parsed = resetPasswordInputSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { tokenHash, password, code } = parsed.data;
  if (await isThrottled("reset_password")) return { message: RATE_LIMITED };

  const supabase = await createClient();
  if (await isRecoveryLinkFresh(tokenHash)) {
    const { error } = await supabase.auth.verifyOtp({ type: "recovery", token_hash: tokenHash });
    if (error) redirect(`/${defaultLocale}/reset-password`);
  } else if (!(await hasRecoverySession())) {
    redirect(`/${defaultLocale}/reset-password`);
  }

  if (code) {
    const codeError = await verifyAnyTotp(supabase, code);
    if (codeError) return codeRefusal(codeError);
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error?.code === "insufficient_aal") return secondStep(supabase);
  if (error) return updateRefusal(error);
  await forgetPendingEmail();

  if (!(await endOtherSessions(supabase))) return { message: OTHER_SESSIONS_KEPT };

  const user = await getCurrentUser();
  redirect(homePath(defaultLocale, user?.accountKind ?? null));
}
