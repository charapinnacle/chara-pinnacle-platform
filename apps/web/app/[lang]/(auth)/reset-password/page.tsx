import type { Metadata } from "next";
import { Link2Off } from "lucide-react";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { hasRecoverySession, isRecoveryLinkFresh } from "@/lib/dal/recovery";
import { accountMessages } from "@/lib/i18n/messages/auth/account";

export async function generateMetadata({ params }: PageProps<"/[lang]/reset-password">): Promise<Metadata> {
  return { title: accountMessages((await params).lang).reset.title, robots: { index: false } };
}

export default async function ResetPasswordPage({
  params,
  searchParams,
}: PageProps<"/[lang]/reset-password">) {
  const [{ lang }, { token_hash: tokenHash }] = await Promise.all([params, searchParams]);
  const t = accountMessages(lang).reset;
  // Each submission re-renders this page: once the link is spent, the session it opened keeps the form up.
  const open =
    typeof tokenHash === "string" &&
    ((await isRecoveryLinkFresh(tokenHash)) || (await hasRecoverySession()));
  if (!open) {
    return (
      <AuthCard icon={Link2Off} title={t.expired}>
        <TextLink standalone="center" href={`/${lang}/forgot-password`}>
          {t.requestNew}
        </TextLink>
      </AuthCard>
    );
  }
  return (
    <AuthCard title={t.title}>
      <ResetPasswordForm tokenHash={tokenHash} />
    </AuthCard>
  );
}
