"use server";

import { redirect } from "next/navigation";
import { logAuthFailure } from "@/lib/auth-errors";
import { isThrottled } from "@/lib/dal/rate-limit";
import { env, googleSignInEnabled } from "@/lib/env";
import type { GoogleErrorCode } from "@/lib/google-sign-in";
import { rememberLang } from "@/lib/i18n/lang-cookie";
import { requestLang } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";

async function backToLogin(error: GoogleErrorCode): Promise<never> {
  redirect(`/${await requestLang()}/login?error=${error}`);
}

// Starts the PKCE flow on the server: the code verifier is stored in the session cookies here and the browser is
// sent to Auth's authorize URL, which sends it on to Google. The same address serves sign-up and log-in.
export async function continueWithGoogle(): Promise<void> {
  if (!googleSignInEnabled()) return backToLogin("unavailable");
  if (await isThrottled("login")) return backToLogin("rate_limited");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${env.NEXT_PUBLIC_SITE_URL}/auth/callback` },
  });
  if (error) {
    logAuthFailure("Google sign-in start", error);
    return backToLogin("failed");
  }
  // The callback has no language in its address: the page after it opens in this one.
  await rememberLang(await requestLang());
  redirect(data.url);
}
