import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { CheckEmailPanel } from "@/components/auth/check-email-panel";
import { ResendForm } from "@/components/auth/resend-form";
import { AuthCard, cardDividerClassName } from "@/components/layout/auth-card";
import { changeSignupAddress, resendSignupEmail } from "@/lib/actions/auth";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { cooldownLeft, maskEmail, pendingEmail } from "@/lib/pending-email";

export async function generateMetadata({ params }: PageProps<"/[lang]/verify-email">): Promise<Metadata> {
  return { title: accountMessages((await params).lang).verify.title };
}

// After sign-up the address comes from the cookie the sign-up set, so the page offers a plain Resend button; a person who
// arrives without it (a bookmark, another browser, an expired link) is asked for the address, as before.
export default async function VerifyEmailPage({ params, searchParams }: PageProps<"/[lang]/verify-email">) {
  const [{ lang }, { error }] = await Promise.all([params, searchParams]);
  const t = accountMessages(lang).verify;
  const invalidLink = error === "invalid_link";
  const pending = invalidLink ? null : await pendingEmail("signup");
  if (pending) {
    return (
      // True for every address (D89): a new account gets the confirmation link, an existing one an email with a sign-in link.
      <AuthCard
        icon={Mail}
        title={t.title}
        description={t.sentTo(maskEmail(pending.email))}
      >
        <p className="text-center text-small text-muted-foreground text-balance">{t.linkValid}</p>
        <CheckEmailPanel
          initialCooldown={cooldownLeft(pending.sentAt)}
          resend={resendSignupEmail}
          changeAddress={changeSignupAddress}
        />
      </AuthCard>
    );
  }
  return (
    <AuthCard
      icon={Mail}
      title={invalidLink ? t.invalidLink : t.title}
      description={invalidLink ? t.enterEmail : t.sent}
    >
      <div className={cardDividerClassName}>
        <ResendForm />
      </div>
    </AuthCard>
  );
}
