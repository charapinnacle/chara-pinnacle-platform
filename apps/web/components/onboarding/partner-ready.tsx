import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { OnboardingPanel } from "@/components/onboarding/onboarding-panel";
import type { PartnerStepNavigation } from "@/components/onboarding/onboarding-steps";
import { ReviewChecks } from "@/components/onboarding/review-checks";
import { SubmitForReview } from "@/components/onboarding/submit-for-review";
import { WelcomeTiles } from "@/components/onboarding/welcome-tiles";
import type { Locale } from "@/lib/i18n/locale";
import { partnerOnboardingMessages } from "@/lib/i18n/messages/onboarding/partner";
import {
  billingPath,
  homePath,
  membersPath,
  partnerStepPath,
  whereYouServePath,
  workforceProfilePath,
} from "@/lib/routes";
import { infoStepIndexes, type InfoStep } from "@/lib/validation/partner-review";

type Organization = { slug: string; displayName: string };

// Where a request for information about a step leads (FR-J4 AC7): the step itself, reopened, or for the licences their
// section of the workforce profile.
const reopenLinks = {
  company: (lang: string) => partnerStepPath(lang, "company"),
  where_you_serve: (lang: string) => whereYouServePath(lang),
  commitments: (lang: string) => partnerStepPath(lang, "commitments"),
  licences: (lang: string, slug: string) => licencesPath(lang, slug),
} as const satisfies Record<InfoStep, (lang: string, slug: string) => string>;

function licencesPath(lang: string, slug: string): string {
  return `${workforceProfilePath(lang, slug)}#licences-heading`;
}

type PartnerReadyStepProps = {
  lang: Locale;
  organization: Organization;
  // The owner or an admin submits; a member reads the step.
  manager: boolean;
  targetDays: number;
  // Staff asked for more information (review_status info_requested), about this step when they named one.
  infoRequested: boolean;
  infoStep: InfoStep | null;
  // What our team wrote with the request (FR-J4 AC7).
  message: string | null;
  // A staffing company's available workforce (FR-K3), listed before it submits: occupations, numbers and source countries.
  availability?: React.ReactNode;
  // The licences, added in place by the owner or an admin; null for a member, who reads the link to the profile.
  licences?: React.ReactNode;
  // Every partner needs a current licence before it submits, and a staffing company a listing too
  // (private.partner_profile_missing); the card names the licence of the partner's type.
  staffing: boolean;
  // The sidebar's links back to the steps reached.
  nav: PartnerStepNavigation;
};

// Ready, the last step of partner onboarding (FR-J1 AC10, AC11): what staff check, how long it takes, and the submission
// by the owner or an admin. After a request for information it names the step staff reopened and links to it.
export function PartnerReadyStep({
  lang,
  organization,
  manager,
  targetDays,
  infoRequested,
  infoStep,
  message,
  availability,
  licences,
  staffing,
  nav,
}: PartnerReadyStepProps) {
  const p = partnerOnboardingMessages(lang);
  const t = p.ready;
  return (
    <OnboardingPanel
      lang={lang}
      partnerStep={{ current: 5, reopened: infoStep ? infoStepIndexes[infoStep] : undefined, ...nav }}
      title={infoRequested ? t.againTitle : t.title}
      description={t.description(organization.displayName, targetDays)}
    >
      {infoRequested ? (
        <Notice tone="warning" role="status">
          <p>{t.infoRequested[infoStep ?? "none"]}</p>
          {message ? (
            <>
              <p className="mt-2 font-medium">{t.messageFromTeam}</p>
              <p className="whitespace-pre-line break-words">{message}</p>
            </>
          ) : null}
          {manager && infoStep ? (
            <TextLink href={reopenLinks[infoStep](lang, organization.slug)} className="mt-2 inline-block">
              {p.reopen[infoStep]}
            </TextLink>
          ) : null}
        </Notice>
      ) : null}
      {availability ? (
        <Card as="section" padding="lg" elevated aria-labelledby="ready-availability-heading" className="gap-5">
          <div className="grid gap-1">
            <h2 id="ready-availability-heading" className="text-h3">
              {t.availabilityHeading}
            </h2>
            <p className="text-body text-muted-foreground">{staffing ? t.availabilityTextStaffing : t.availabilityText}</p>
          </div>
          {availability}
        </Card>
      ) : null}
      <Card as="section" padding="lg" elevated aria-labelledby="ready-licences-heading" className="gap-5">
        <div className="grid gap-1">
          <h2 id="ready-licences-heading" className="text-h3">
            {staffing ? t.agencyLicenceHeading : t.recruitmentLicenceHeading}
          </h2>
          <p className="text-body text-muted-foreground">{staffing ? t.agencyLicenceText : t.recruitmentLicenceText}</p>
        </div>
        {licences ?? (
          <TextLink standalone href={licencesPath(lang, organization.slug)}>
            {t.seeLicences}
          </TextLink>
        )}
      </Card>
      <Card padding="lg" elevated className="gap-5">
        <ReviewChecks id="review-checks" />
        {manager ? (
          <SubmitForReview slug={organization.slug} again={infoRequested} backHref={partnerStepPath(lang, "commitments")} />
        ) : (
          <Notice tone="info" role="status">
            {t.memberSubmits(organization.displayName)}
          </Notice>
        )}
      </Card>
    </OnboardingPanel>
  );
}

type PartnerReviewPendingProps = {
  lang: Locale;
  organization: Organization;
  targetDays: number;
  wasListed: boolean;
  // The owner or an admin chooses the plan and invites the team; a member is offered the profile and the dashboard.
  manager: boolean;
};

// The Ready step once the company is in the staff queue (FR-J1 AC11): it says the company is being reviewed, how long that
// usually takes and what staff check, and offers what can be done meanwhile: the workforce profile, and for the owner and
// admins choosing a plan and inviting the team. Never "approved" or "verified" (decision 2.6).
export function PartnerReviewPending({ lang, organization, targetDays, wasListed, manager }: PartnerReviewPendingProps) {
  const t = partnerOnboardingMessages(lang).pending;
  return (
    <OnboardingPanel
      lang={lang}
      partnerStep={{ current: 5 }}
      title={t.title}
      description={(wasListed ? t.descriptionListed : t.description)(organization.displayName, targetDays)}
    >
      <ReviewChecks id="review-checks" />
      <section aria-labelledby="next-heading" className="grid gap-3">
        <h2 id="next-heading" className="text-h3">
          {t.nextHeading}
        </h2>
        <WelcomeTiles
          tiles={[
            { href: workforceProfilePath(lang, organization.slug), ...t.tiles.profile },
            ...(manager
              ? [
                  { href: billingPath(lang, organization.slug), ...t.tiles.plan },
                  { href: membersPath(lang, organization.slug), ...t.tiles.invite },
                ]
              : []),
            { href: homePath(lang, "company"), ...t.tiles.dashboard },
          ]}
        />
      </section>
    </OnboardingPanel>
  );
}
