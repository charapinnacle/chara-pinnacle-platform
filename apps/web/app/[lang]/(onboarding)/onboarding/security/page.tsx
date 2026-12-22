import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { EnrolmentStartForm } from "@/components/mfa/enrolment-start-form";
import { OnboardingPanel } from "@/components/onboarding/onboarding-panel";
import { OnboardingSteps } from "@/components/onboarding/onboarding-steps";
import { hasVerifiedTotpFactor } from "@/lib/dal/mfa";
import { getMyOrganization } from "@/lib/dal/organizations";
import { requireUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { onboardingStartMessages } from "@/lib/i18n/messages/onboarding/start";
import { homePath, onboardingPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/onboarding/security">): Promise<Metadata> {
  const { lang } = await params;
  return { title: onboardingStartMessages(lang).security.title, robots: { index: false } };
}

// The owner's two-step set-up as a step of onboarding, after the company and before the welcome screen. The same set-up
// stays on /mfa for every other case (an administrator, a backup device, an owner who skipped this page).
export default async function OnboardingSecurityPage({ params }: PageProps<"/[lang]/onboarding/security">) {
  const lang = asLocale((await params).lang);
  const t = onboardingStartMessages(lang).security;
  const user = await requireUser(lang);
  if (user.accountKind !== "company") redirect(homePath(lang, user.accountKind));
  const [organization, twoStepDone] = await Promise.all([getMyOrganization(user.id), hasVerifiedTotpFactor(lang)]);
  // The Security step of a partner (FR-J1) is a step of /onboarding, after Where you serve and Commitments.
  if (!organization || organization.type !== "employer") redirect(onboardingPath(lang));
  if (organization.role !== "owner" || twoStepDone) redirect(homePath(lang, "company"));

  return (
    <OnboardingPanel
      lang={lang}
      steps={<OnboardingSteps lang={lang} kind="company" current={1} />}
      title={t.title}
      wide
      description={t.description}
    >
      <EnrolmentStartForm first next={onboardingPath(lang, "welcome")} />
    </OnboardingPanel>
  );
}
