import type { User } from "@supabase/supabase-js";
import type { Locale } from "@/lib/i18n/locale";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { errorMessages } from "@/lib/i18n/messages/common/errors";

const GOOGLE_ERROR_CODES = ["cancelled", "email_unverified", "suspended", "unavailable", "rate_limited", "failed"] as const;

export type GoogleErrorCode = (typeof GOOGLE_ERROR_CODES)[number];

export function googleErrorMessage(code: GoogleErrorCode, lang: Locale): string {
  const t = accountMessages(lang).google;
  const errors = errorMessages(lang);
  return {
    cancelled: t.cancelled,
    email_unverified: t.emailUnverified,
    suspended: errors.suspended,
    unavailable: t.unavailable,
    rate_limited: errors.rateLimited,
    failed: t.failed,
  }[code];
}

export function isGoogleErrorCode(value: unknown): value is GoogleErrorCode {
  return (GOOGLE_ERROR_CODES as readonly unknown[]).includes(value);
}

// Maps what Auth puts in the callback URL (`error`, `error_code`) or in the error of the code exchange (`code`)
// to a code the login page can show; anything unknown is a plain failure, never the provider's own text.
export function googleErrorCode(authError: string | null | undefined): GoogleErrorCode {
  switch (authError) {
    case "access_denied":
      return "cancelled";
    case "provider_email_needs_verification":
      return "email_unverified";
    case "user_banned":
      return "suspended";
    case "signup_disabled":
    case "provider_disabled":
    case "oauth_provider_not_supported":
      return "unavailable";
    case "over_request_rate_limit":
      return "rate_limited";
    default:
      return "failed";
  }
}

// Auth links a Google sign-in to an existing account only when the address is verified, but this is checked again
// on the session it issued: both the account address and the Google identity must be verified.
export function hasVerifiedGoogleEmail(user: Pick<User, "email_confirmed_at" | "identities">): boolean {
  const google = user.identities?.find((identity) => identity.provider === "google");
  return Boolean(user.email_confirmed_at) && google?.identity_data?.email_verified === true;
}
