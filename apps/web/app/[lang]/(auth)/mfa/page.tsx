import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";
import { TextLink } from "@/components/forms/text-link";
import { AuthCard } from "@/components/layout/auth-card";
import { ChallengeForm } from "@/components/mfa/challenge-form";
import { EnrolmentStartForm } from "@/components/mfa/enrolment-start-form";
import { listVerifiedFactors } from "@/lib/dal/mfa";
import { requireUser } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { mfaMessages } from "@/lib/i18n/messages/auth/mfa";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";
import { homePath } from "@/lib/routes";
import { mfaReturnPath } from "@/lib/safe-next";
import { MAX_TOTP_FACTORS } from "@/lib/validation/mfa";
import { BRAND_NAME } from "@/lib/brand";

export async function generateMetadata({ params }: PageProps<"/[lang]/mfa">): Promise<Metadata> {
  return { title: mfaMessages((await params).lang).pageTitle, robots: { index: false } };
}

export default async function MfaPage({ params, searchParams }: PageProps<"/[lang]/mfa">) {
  const lang = asLocale((await params).lang);
  const { next } = await searchParams;
  const user = await requireUser(lang);
  const nextPath = typeof next === "string" ? next : undefined;
  const home = homePath(lang, user.accountKind);
  const factors = await listVerifiedFactors(lang);
  const t = mfaMessages(lang);

  if (factors.length === 0) {
    return (
      <AuthCard
        icon={ShieldCheck}
        title={t.setUpTitle}
        wide
      >
        <EnrolmentStartForm first next={nextPath} />
      </AuthCard>
    );
  }

  if (user.aal !== "aal2") {
    return (
      <AuthCard
        icon={ShieldCheck}
        title={t.verifyTitle}
        description={t.verifyDescription}
        footer={t.lostDevice(BRAND_NAME)}
      >
        <ChallengeForm devices={factors} next={nextPath} />
      </AuthCard>
    );
  }

  const requested = mfaReturnPath(lang, nextPath, "");
  if (requested) redirect(requested);

  return (
    <AuthCard
      icon={ShieldCheck}
      title={t.onTitle}
      wide
      description={t.onDescription}
    >
      <ul className="grid gap-2 text-body">
        {factors.map((factor) => (
          <li key={factor.id} className="rounded-lg border px-3.5 py-3">
            <span className="font-medium">{factor.name}</span>
            <span className="text-muted-foreground">{t.added(formatDate(factor.createdAt, lang))}</span>
          </li>
        ))}
      </ul>
      {factors.length < MAX_TOTP_FACTORS ? (
        <section aria-labelledby="mfa-backup-heading" className="grid gap-4">
          <h2 id="mfa-backup-heading" className="text-h2">
            {t.addBackupHeading}
          </h2>
          <p className="text-body text-muted-foreground">{t.addBackupText}</p>
          <EnrolmentStartForm key={factors.length} />
        </section>
      ) : (
        <p className="text-body text-muted-foreground">{authErrorMessages(lang).tooManyFactors}</p>
      )}
      <TextLink standalone="flush" href={home}>
        {t.continue}
      </TextLink>
    </AuthCard>
  );
}
