"use server";

import type { AuthError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { isRateLimit, logAuthFailure } from "@/lib/auth-errors";
import { isThrottled } from "@/lib/dal/rate-limit";
import { getCurrentUser, landingPath } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { safeNextPath } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/server";
import { loginInputSchema, type LoginInput } from "@/lib/validation/login";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

type LoginResult = { errors?: FieldErrors; message?: string; unconfirmed?: true };

function refusal(error: AuthError, lang: Locale): LoginResult {
  const t = errorMessages(lang);
  if (isRateLimit(error)) return { message: t.rateLimited };
  if (error.code === "invalid_credentials") return { message: authErrorMessages(lang).invalidCredentials };
  if (error.code === "email_not_confirmed") return { message: authErrorMessages(lang).unconfirmed, unconfirmed: true };
  // Auth checks the sign-in ban before the password, so a suspended account is told apart whatever was typed.
  if (error.code === "user_banned") return { message: t.suspended };
  logAuthFailure("Login", error);
  return { message: t.genericFailure };
}

export async function signIn(input: LoginInput): Promise<LoginResult | undefined> {
  const lang = await requestLang();
  const parsed = loginInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { email, password, next } = parsed.data;
  if (await isThrottled("login")) return { message: errorMessages(lang).rateLimited };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return refusal(error, lang);

  const user = await getCurrentUser();
  if (user?.suspended) {
    await supabase.auth.signOut({ scope: "local" });
    return { message: errorMessages(lang).suspended };
  }

  const target = safeNextPath(next);
  redirect(target === "/" ? await landingPath(lang, user?.accountKind ?? null) : target);
}

// next: a page of the site to open once logged out, such as an invitation meant for another account.
export async function signOut(next?: string): Promise<{ message: string } | undefined> {
  const lang = await requestLang();
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut({ scope: "local" });
  if (error) {
    logAuthFailure("Logout", error);
    return { message: errorMessages(lang).genericFailure };
  }
  const target = safeNextPath(next);
  redirect(target === "/" ? `/${lang}/login` : target);
}
