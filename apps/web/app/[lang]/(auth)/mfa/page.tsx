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
import { homePath } from "@/lib/routes";
import { mfaReturnPath } from "@/lib/safe-next";
import { MAX_FACTORS, TOO_MANY_FACTORS } from "@/lib/validation/mfa";
import { BRAND_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: "Two-step verification", robots: { index: false } };

export default async function MfaPage({ params, searchParams }: PageProps<"/[lang]/mfa">) {
  const { lang } = await params;
  const { next } = await searchParams;
  const user = await requireUser(lang);
  const nextPath = typeof next === "string" ? next : undefined;
  const home = homePath(lang, user.accountKind);
  const factors = await listVerifiedFactors(lang);

  if (factors.length === 0) {
    return (
      <AuthCard
        icon={ShieldCheck}
        title="Set up two-step verification"
        description="Use a passkey: your phone or computer confirms it is you with Face ID, a fingerprint or its screen lock. Or scan a QR code with a free authenticator app, such as Google Authenticator, Microsoft Authenticator or the Passwords app on iPhone, and enter the code it shows. Both are free."
      >
        <EnrolmentStartForm first next={nextPath} />
      </AuthCard>
    );
  }

  if (user.aal !== "aal2") {
    const kinds = new Set(factors.map((factor) => factor.type));
    return (
      <AuthCard
        icon={ShieldCheck}
        title="Verify it is you"
        description={
          kinds.size > 1
            ? "Use your passkey or enter a code from your authenticator app to continue."
            : kinds.has("webauthn")
              ? "Use your passkey to continue."
              : "Enter a code from your authenticator app to continue."
        }
        footer={`Lost your device? Use your backup device if you added one. Otherwise contact ${BRAND_NAME} support: a platform administrator resets your two-step verification after checking your identity, and you then set it up again.`}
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
      title="Two-step verification is on"
      description="Your account asks for one of these devices each time you log in."
    >
      <ul className="grid gap-2 text-body">
        {factors.map((factor) => (
          <li key={factor.id} className="rounded-lg border px-3.5 py-3">
            <span className="font-medium">{factor.name}</span>
            <span className="text-muted-foreground">
              {" "}
              · {factor.type === "webauthn" ? "passkey" : "authenticator app"}, added {formatDate(factor.createdAt)}
            </span>
          </li>
        ))}
      </ul>
      {factors.length < MAX_FACTORS ? (
        <section aria-labelledby="mfa-backup-heading" className="grid gap-4">
          <h2 id="mfa-backup-heading" className="text-h2">
            Add a backup device
          </h2>
          <p className="text-body text-muted-foreground">
            A passkey or an authenticator app on another device lets you log in if you lose the first one.
          </p>
          <EnrolmentStartForm key={factors.length} />
        </section>
      ) : (
        <p className="text-body text-muted-foreground">{TOO_MANY_FACTORS}</p>
      )}
      <TextLink standalone="flush" href={home}>
        Continue
      </TextLink>
    </AuthCard>
  );
}
