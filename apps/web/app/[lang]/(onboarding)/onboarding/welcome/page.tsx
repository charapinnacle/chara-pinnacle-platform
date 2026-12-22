import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OnboardingPanel } from "@/components/onboarding/onboarding-panel";
import { OnboardingSteps } from "@/components/onboarding/onboarding-steps";
import { WelcomeTiles } from "@/components/onboarding/welcome-tiles";
import { getMyOrganization } from "@/lib/dal/organizations";
import { getPassport } from "@/lib/dal/passport";
import { requireUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { onboardingStartMessages } from "@/lib/i18n/messages/onboarding/start";
import { billingPath, homePath, jobsPath, membersPath, onboardingPath } from "@/lib/routes";
import { welcomeIsDue } from "@/lib/welcome-cookie";

export async function generateMetadata({ params }: PageProps<"/[lang]/onboarding/welcome">): Promise<Metadata> {
  const { lang } = await params;
  return { title: onboardingStartMessages(lang).welcomeTitle, robots: { index: false } };
}

// Shown once, right after the last step (welcome-cookie.ts); any later visit goes to the dashboard, whose empty states
// guide from then on.
export default async function WelcomePage({ params }: PageProps<"/[lang]/onboarding/welcome">) {
  const lang = asLocale((await params).lang);
  const t = onboardingStartMessages(lang).welcome;
  const user = await requireUser(lang);
  if (!(await welcomeIsDue(user.id))) redirect(homePath(lang, user.accountKind));

  if (user.accountKind === "company") {
    const organization = await getMyOrganization(user.id);
    if (!organization || organization.type !== "employer") redirect(onboardingPath(lang));
    return (
      <OnboardingPanel
        lang={lang}
        steps={<OnboardingSteps lang={lang} kind="company" current={2} />}
        title={t.title(organization.displayName)}
        description={t.companyDescription}
      >
        <WelcomeTiles
          tiles={[
            { href: `${jobsPath(lang, organization.slug)}/new`, ...t.companyTiles.postJob },
            { href: membersPath(lang, organization.slug), ...t.companyTiles.invite },
            { href: billingPath(lang, organization.slug), ...t.companyTiles.plan },
          ]}
        />
      </OnboardingPanel>
    );
  }

  const passport = await getPassport(user.id);
  if (!passport) redirect(onboardingPath(lang));
  return (
    <OnboardingPanel
      lang={lang}
      steps={<OnboardingSteps lang={lang} kind="worker" current={1} />}
      title={t.title(passport.firstName)}
      description={t.workerDescription}
    >
      <WelcomeTiles
        tiles={[
          { href: `/${lang}/jobs`, ...t.workerTiles.search },
          { href: `/${lang}/passport`, ...t.workerTiles.passport },
          { href: `/${lang}/passport#experience`, ...t.workerTiles.availability },
        ]}
      />
    </OnboardingPanel>
  );
}
