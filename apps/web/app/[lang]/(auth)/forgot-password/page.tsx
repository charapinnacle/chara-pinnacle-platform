import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { googleSignInEnabled } from "@/lib/env";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { prefilledEmail } from "@/lib/pending-email";

export async function generateMetadata({ params }: PageProps<"/[lang]/forgot-password">): Promise<Metadata> {
  return { title: accountMessages((await params).lang).forgot.title };
}

export default async function ForgotPasswordPage({
  params,
}: PageProps<"/[lang]/forgot-password">) {
  const [{ lang }, defaultEmail] = await Promise.all([params, prefilledEmail("recovery")]);
  const t = accountMessages(lang).forgot;
  return (
    <AuthCard
      title={t.title}
      description={googleSignInEnabled() ? `${t.description} ${t.googleNote}` : t.description}
      footer={
        <TextLink standalone="flush" href={`/${lang}/login`}>
          {t.backToLogIn}
        </TextLink>
      }
    >
      <ForgotPasswordForm defaultEmail={defaultEmail} />
    </AuthCard>
  );
}
