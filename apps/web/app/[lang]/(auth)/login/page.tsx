import type { Metadata } from "next";
import { GoogleSignIn } from "@/components/auth/google-sign-in";
import { LoginForm } from "@/components/auth/login-form";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { googleSignInEnabled } from "@/lib/env";
import { googleErrorMessage, isGoogleErrorCode } from "@/lib/google-sign-in";
import { BRAND_NAME } from "@/lib/brand";
import { asLocale } from "@/lib/i18n/locale";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { signUpPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/login">): Promise<Metadata> {
  return { title: accountMessages((await params).lang).logIn.title };
}

export default async function LoginPage({
  params,
  searchParams,
}: PageProps<"/[lang]/login">) {
  const [{ lang: raw }, { next, error, ended }] = await Promise.all([params, searchParams]);
  const lang = asLocale(raw);
  const t = accountMessages(lang);
  const google = googleSignInEnabled();
  // Someone sent here by Post a job is most likely a new employer, so the sign-up link starts them as one.
  const signUp = typeof next === "string" && next === `/${lang}/post-job` ? signUpPath(lang, "company") : `/${lang}/signup`;
  return (
    <AuthCard
      title={t.logIn.title}
      footer={
        <p className="flex flex-wrap items-center gap-x-1.5">
          {t.logIn.newTo(BRAND_NAME)}
          <TextLink standalone="flush" href={signUp}>
            {t.logIn.createAccount}
          </TextLink>
        </p>
      }
    >
      {ended === "idle" || ended === "limit" ? (
        <Notice tone="info" role="status">
          {ended === "idle" ? t.logIn.endedIdle : t.logIn.endedLimit}
        </Notice>
      ) : null}
      {isGoogleErrorCode(error) ? (
        <Notice tone="error" role="alert">
          {googleErrorMessage(error, lang)}
        </Notice>
      ) : null}
      {google ? (
        <GoogleSignIn note={t.logIn.googleNote} />
      ) : null}
      <LoginForm next={typeof next === "string" ? next : undefined} />
    </AuthCard>
  );
}
