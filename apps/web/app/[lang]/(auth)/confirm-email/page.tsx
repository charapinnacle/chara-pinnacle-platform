import type { Metadata } from "next";
import { MailCheck } from "lucide-react";
import { redirect } from "next/navigation";
import { ConfirmButton } from "@/components/auth/confirm-button";
import { AuthCard } from "@/components/layout/auth-card";
import { confirmEmail } from "@/lib/actions/auth";
import { accountMessages } from "@/lib/i18n/messages/auth/account";

export async function generateMetadata({ params }: PageProps<"/[lang]/confirm-email">): Promise<Metadata> {
  return { title: accountMessages((await params).lang).confirm.title, robots: { index: false } };
}

export default async function ConfirmEmailPage({
  params,
  searchParams,
}: PageProps<"/[lang]/confirm-email">) {
  const [{ lang }, { token_hash: tokenHash }] = await Promise.all([params, searchParams]);
  if (typeof tokenHash !== "string") redirect(`/${lang}/verify-email?error=invalid_link`);
  const t = accountMessages(lang).confirm;
  return (
    <AuthCard icon={MailCheck} title={t.heading} description={t.description}>
      <form action={confirmEmail} className="grid">
        <input type="hidden" name="token_hash" value={tokenHash} />
        <ConfirmButton />
      </form>
    </AuthCard>
  );
}
