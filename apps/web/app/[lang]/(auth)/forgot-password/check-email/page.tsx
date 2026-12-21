import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { redirect } from "next/navigation";
import { CheckEmailPanel } from "@/components/auth/check-email-panel";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { changeRecoveryAddress, resendResetEmail } from "@/lib/actions/recovery";
import { asLocale } from "@/lib/i18n/locale";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { rich } from "@/lib/i18n/rich";
import { cooldownLeft, maskEmail, pendingEmail } from "@/lib/pending-email";
import { signUpPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/forgot-password/check-email">): Promise<Metadata> {
  return { title: accountMessages((await params).lang).forgot.sentTitle, robots: { index: false } };
}

export default async function ResetSentPage({ params }: PageProps<"/[lang]/forgot-password/check-email">) {
  const lang = asLocale((await params).lang);
  const t = accountMessages(lang).forgot;
  const pending = await pendingEmail("recovery");
  if (!pending) redirect(`/${lang}/forgot-password`);
  return (
    <AuthCard
      icon={Mail}
      title={t.sentTitle}
      description={t.sentDescription(maskEmail(pending.email))}
    >
      <p className="text-center text-small text-muted-foreground text-balance">
        {rich(t.notReceived, { link: (text) => <TextLink href={signUpPath(lang)}>{text}</TextLink> })}
      </p>
      <CheckEmailPanel
        initialCooldown={cooldownLeft(pending.sentAt)}
        resend={resendResetEmail}
        changeAddress={changeRecoveryAddress}
      />
    </AuthCard>
  );
}
