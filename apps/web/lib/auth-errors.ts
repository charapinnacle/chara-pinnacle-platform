import type { AuthError, AuthWeakPasswordError } from "@supabase/supabase-js";
import type { Locale } from "@/lib/i18n/locale";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";

export function logAuthFailure(action: string, error: AuthError): void {
  console.error(`${action} failed`, { code: error.code, status: error.status });
}

// Auth answers the per-address minimum interval and the hourly email cap with one error code.
export function isAddressThrottle(error: AuthError): boolean {
  return (
    error.code === "over_email_send_rate_limit" &&
    error.message.includes("you can only request this after")
  );
}

// Auth rolls the sign-up back when its mail provider refuses the message, and answers an internal error whose message
// names the email it could not send.
export function isEmailSendFailure(error: AuthError): boolean {
  return error.status === 500 && /^error sending .* email$/i.test(error.message);
}

export function isRateLimit(error: AuthError): boolean {
  return (
    error.code === "over_request_rate_limit" ||
    (error.code === "over_email_send_rate_limit" && !isAddressThrottle(error))
  );
}

export function isWrongCode(error: AuthError): boolean {
  return error.code === "mfa_verification_failed" || error.code === "mfa_challenge_expired";
}

export function weakPasswordMessage(error: AuthWeakPasswordError, lang: Locale): string {
  const t = authErrorMessages(lang);
  return error.reasons.includes("pwned") ? t.breachedPassword : t.weakPassword;
}
