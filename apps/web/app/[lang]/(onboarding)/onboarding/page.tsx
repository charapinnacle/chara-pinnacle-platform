import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import * as z from "zod";
import { LegalEntityForm } from "@/components/billing/legal-entity-form";
import { ChooseKindForm } from "@/components/consent/choose-kind-form";
import { CommitKind } from "@/components/consent/commit-kind";
import { ConsentForm } from "@/components/consent/consent-form";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { EnrolmentStartForm } from "@/components/mfa/enrolment-start-form";
import { Card } from "@/components/layout/card";
import { LinkButton } from "@/components/layout/link-button";
import { OnboardingPanel } from "@/components/onboarding/onboarding-panel";
import { OnboardingSteps } from "@/components/onboarding/onboarding-steps";
import { StepActions } from "@/components/onboarding/step-actions";
import { PartnerReadyStep, PartnerReviewPending } from "@/components/onboarding/partner-ready";
import { AvailabilitySection } from "@/components/organization/availability-section";
import { LicencesSection } from "@/components/organization/licences-section";
import { CommitmentDocument } from "@/components/organization/commitment-document";
import { CommitmentForm } from "@/components/organization/commitment-form";
import { OrganizationForm } from "@/components/organization/organization-form";
import { ProfileForm } from "@/components/organization/profile-form";
import { WhereYouServeForm } from "@/components/organization/where-you-serve-form";
import { WorkforceOfferForm } from "@/components/organization/workforce-offer-form";
import { CreatePassportForm } from "@/components/passport/create-passport-form";
import { commitAccountKind } from "@/lib/actions/consents";
import { geographiesComplete, getOrganizationGeographies } from "@/lib/dal/geographies";
import { getBillingState } from "@/lib/dal/billing";
import { getCommitmentStatus } from "@/lib/dal/commitment";
import { getLegalDocument, getOnboardingDocuments, getSignUpForm } from "@/lib/dal/legal";
import { getLicenceSettings, getPartnerLicences } from "@/lib/dal/licences";
import { hasVerifiedTotpFactor } from "@/lib/dal/mfa";
import { getMyOrganization, getOrganizationProfile } from "@/lib/dal/organizations";
import { getPartnerReview, getReviewOutcome, getReviewTargetDays } from "@/lib/dal/partner-review";
import { getPassport } from "@/lib/dal/passport";
import { getInvitationPreview } from "@/lib/dal/team";
import { getCountries, getIndustries, getLanguages, getOccupations, type ReferenceItem } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { getUnenforcedAllowances, getUsagePrompts } from "@/lib/dal/usage";
import { getAvailabilityRules, getWorkforceListings } from "@/lib/dal/workforce-availability";
import { getWorkforceOffer, workforceOfferComplete, workforceOfferDefaults } from "@/lib/dal/workforce-offer";
import { asLocale, countryFromAcceptLanguage, type Locale } from "@/lib/i18n/locale";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { partnerOnboardingMessages } from "@/lib/i18n/messages/onboarding/partner";
import { onboardingStartMessages } from "@/lib/i18n/messages/onboarding/start";
import { pendingInvitationToken } from "@/lib/invitation-cookie";
import {
  billingPath,
  homePath,
  mfaPath,
  onboardingPath,
  organizationProfilePath,
  partnerStepPath,
  whatYouOfferPath,
  whereYouServePath,
} from "@/lib/routes";
import { COMMITMENT_SLUG, commitmentOutdated } from "@/lib/validation/commitment";
import { awaitingReview, infoStepIndexes, submittable } from "@/lib/validation/partner-review";
import { partnerTypeSchema, type PartnerType } from "@/lib/validation/sign-up";

export async function generateMetadata({ params }: PageProps<"/[lang]/onboarding">): Promise<Metadata> {
  const { lang } = await params;
  return { title: onboardingStartMessages(lang).welcomeTitle };
}

// The first step that is not done yet: a person who left half-way and comes back lands on it. An owner who created the
// company but has no authenticator yet continues with the two-step set-up. A recruitment or staffing company (FR-J1)
// goes Company, Where you serve, What you offer, Commitments, Security, Ready (PartnerNextStep).
export default async function OnboardingPage({
  params,
  searchParams,
}: PageProps<"/[lang]/onboarding">) {
  const lang = asLocale((await params).lang);
  const t = onboardingStartMessages(lang);
  const user = await requireUser(lang);
  const partnerType = partnerTypeSchema.safeParse(user.intendedOrganizationType);

  if (user.accountKind === "company") {
    const [organization, countries, industries] = await Promise.all([
      getMyOrganization(user.id),
      getCountries(lang),
      getIndustries(lang),
    ]);
    if (organization?.type === "recruitment_company" || organization?.type === "staffing_company") {
      const { step } = await searchParams;
      const requested = partnerStepSchema.safeParse(step);
      return (
        <PartnerNextStep
          lang={lang}
          aal={user.aal}
          organization={{ ...organization, type: organization.type }}
          countries={countries}
          industries={industries}
          step={requested.success ? requested.data : null}
        />
      );
    }
    if (organization) {
      const ownerWithoutTwoStep = organization.role === "owner" && !(await hasVerifiedTotpFactor(lang));
      redirect(ownerWithoutTwoStep ? onboardingPath(lang, "security") : homePath(lang, "company"));
    }
    const defaultCountry = countryFromAcceptLanguage(
      (await headers()).get("accept-language"),
      countries.map(({ code }) => code),
    );
    // A person who registered from a team invitation joins that team instead of creating a company (FR-A5, and FR-J1 for
    // the team of a recruitment or staffing company).
    const invitation = await pendingInvitationToken();
    const preview = invitation ? await getInvitationPreview(invitation) : null;
    if (
      invitation &&
      preview &&
      preview.email.toLowerCase() === user.email?.toLowerCase() &&
      preview.organizationType === (user.intendedOrganizationType ?? "employer")
    ) {
      redirect(`/${lang}/invitations/${invitation}`);
    }
    if (partnerType.success) {
      return (
        <OnboardingPanel lang={lang} partnerStep={{ current: 0 }} title={t.company.title} description={t.company.partnerDescription}>
          <OrganizationForm
            lang={lang}
            countries={countries}
            industries={industries}
            defaultCountry={defaultCountry}
            partnerType={partnerType.data}
          />
        </OnboardingPanel>
      );
    }
    return (
      <OnboardingPanel
        lang={lang}
        steps={<OnboardingSteps lang={lang} kind="company" current={0} />}
        title={t.company.title}
        description={t.company.employerDescription}
      >
        <OrganizationForm lang={lang} countries={countries} industries={industries} defaultCountry={defaultCountry} />
      </OnboardingPanel>
    );
  }

  if (user.accountKind === "worker") {
    const [passport, countries] = await Promise.all([getPassport(user.id), getCountries(lang)]);
    if (passport) redirect(homePath(lang, "worker"));
    return (
      <OnboardingPanel
        lang={lang}
        steps={<OnboardingSteps lang={lang} kind="worker" current={0} />}
        title={t.worker.title}
        description={t.worker.description}
      >
        <CreatePassportForm countries={countries} />
      </OnboardingPanel>
    );
  }

  if (!user.intendedAccountKind) {
    const form = await getSignUpForm();
    return (
      <OnboardingPanel lang={lang} title={t.chooseKind.title} description={t.chooseKind.description}>
        <ChooseKindForm documents={form.documents} attestationWording={form.attestationWording} />
      </OnboardingPanel>
    );
  }

  const { documents, attestationWording } = await getOnboardingDocuments(
    user.intendedAccountKind,
  );
  return (
    <OnboardingPanel
      lang={lang}
      title={t.setUp[partnerType.success ? partnerType.data : user.intendedAccountKind]}
      description={documents.length === 0 ? undefined : t.documentChanged}
    >
      {documents.length === 0 ? (
        <CommitKind />
      ) : (
        <ConsentForm
          documents={documents}
          attestationWording={attestationWording}
          submitLabel={t.acceptAndContinue}
          onAccept={commitAccountKind}
        />
      )}
    </OnboardingPanel>
  );
}

// The steps a partner opens by their address once they are done (?step=): the countries and the offer of Where you
// serve, the company details, Commitments, and Ready, which needs every earlier step.
const partnerStepSchema = z.enum(["where-you-serve", "what-you-offer", "company", "commitments", "ready"]);

type PartnerStep = z.infer<typeof partnerStepSchema>;

type PartnerNextStepProps = {
  lang: Locale;
  aal: "aal1" | "aal2";
  organization: { id: string; slug: string; displayName: string; type: PartnerType; role: string };
  countries: ReferenceItem[];
  industries: ReferenceItem[];
  step: PartnerStep | null;
};

// The steps after Company for a partner (FR-J1 AC8): Where you serve (FR-K1) until both lists hold a country, then What
// you offer (FR-K2) until it names an occupation and the recruitment type, each a step of the indicator; then Commitments (FR-J3), where the owner alone accepts the employer-pays commitment and an admin or a
// member reads it; then Security, where the owner and each admin set up two-step verification (a member is not asked);
// then Ready, where the owner or an admin submits the company for review, and which shows the pending state once it is
// in the staff queue. A partner who comes back lands on the first step not done; the address of Ready leads there while
// an earlier step is open. After a request for information (info_requested, FR-J4) Ready names the step staff reopened and
// shows their message.
// Only the owner or an admin saves the details; while release 2a is off the steps stay closed.
async function PartnerNextStep({ lang, aal, organization, countries, industries, step }: PartnerNextStepProps) {
  const t = partnerOnboardingMessages(lang);
  if (!(await isReleased("release_partner_directories"))) {
    return (
      <StepPending lang={lang} current={1} title={t.nextWhereYouServe}>
        {t.notOpen(organization.displayName)}
      </StepPending>
    );
  }
  const review = await getPartnerReview(organization.id);
  if (!review) throw new Error("A partner organisation has no review state");
  if (!submittable(review.status)) {
    // A listed or declined partner is past onboarding: its dashboard says where it stands, and an owner or admin keeps the
    // company details on the company profile page.
    if (!awaitingReview(review.status)) {
      redirect(
        step === "company" && organization.role !== "member"
          ? organizationProfilePath(lang, organization.slug)
          : homePath(lang, "company"),
      );
    }
    return (
      <PartnerReviewPending
        lang={lang}
        organization={organization}
        targetDays={await getReviewTargetDays()}
        wasListed={review.listedAt !== null}
        manager={organization.role !== "member"}
      />
    );
  }

  const member = organization.role === "member";
  const [geographies, offer, commitment, twoStepDone] = await Promise.all([
    getOrganizationGeographies(organization.id),
    getWorkforceOffer(organization.id),
    getCommitmentStatus(organization.id),
    member ? true : hasVerifiedTotpFactor(lang),
  ]);
  const geographiesDone = geographiesComplete(geographies);
  const offerDone = workforceOfferComplete(organization.type, offer);
  if (step === "ready" && !(geographiesDone && offerDone && commitment.accepted && twoStepDone)) redirect(onboardingPath(lang));
  const reopened = review.status === "info_requested" && review.infoStep ? infoStepIndexes[review.infoStep] : undefined;
  // The furthest step open, and for the owner or an admin a link back to each step reached (the sidebar).
  const reach = !geographiesDone ? 1 : !offerDone ? 2 : !commitment.accepted ? 3 : !twoStepDone ? 4 : 5;
  const nav = {
    reach,
    links: member
      ? []
      : [
          partnerStepPath(lang, "company"),
          whereYouServePath(lang),
          whatYouOfferPath(lang),
          partnerStepPath(lang, "commitments"),
          null,
          partnerStepPath(lang, "ready"),
        ],
  };

  if (member && !(geographiesDone && offerDone)) {
    return (
      <StepPending lang={lang} current={geographiesDone ? 2 : 1} title={geographiesDone ? t.nextWhatYouOffer : t.nextWhereYouServe}>
        {(geographiesDone ? t.ownerChoosesOffer : t.ownerChoosesCountries)(organization.displayName)}
      </StepPending>
    );
  }

  // The company details are edited with update_organization_profile, which needs aal2 like every change of them.
  if (!member && step === "company") {
    if (aal !== "aal2") redirect(mfaPath(lang, partnerStepPath(lang, "company")));
    const [profile, billing] = await Promise.all([getOrganizationProfile(organization.id), getBillingState(organization.id)]);
    if (!profile) throw new Error("The organisation has no profile");
    const details = t.companyDetails;
    const kinds: Readonly<Record<string, string>> = details.identifierKinds;
    return (
      <OnboardingPanel lang={lang} partnerStep={{ current: 0, ...nav }} title={details.title} description={details.description}>
        <ProfileForm
          slug={organization.slug}
          defaults={profile}
          legalNameLocked={billing.identifier_locked}
          countries={countries}
          industries={industries}
          partner
        />
        <section aria-labelledby="identifier-heading" className="grid gap-2">
          <h2 id="identifier-heading" className="text-h2">
            {details.identifierHeading}
          </h2>
          <p className="text-body text-muted-foreground">
            {billing.identifier ? (
              <>
                {kinds[billing.identifier_kind ?? ""] ?? details.identifier}: <span dir="ltr">{billing.identifier}</span>.
              </>
            ) : (
              details.noIdentifier
            )}{" "}
            {billing.identifier_locked ? details.locked : organization.role === "owner" ? details.ownerCorrects : details.otherCorrects}
          </p>
          {!billing.identifier_locked && organization.role === "owner" ? (
            <LegalEntityForm
              slug={organization.slug}
              defaults={{ identifier: billing.identifier ?? "", identifierKind: billing.identifier_kind ?? "" }}
            />
          ) : null}
        </section>
        <TextLink standalone href={partnerStepPath(lang, "ready")}>
          {details.backToReady}
        </TextLink>
      </OnboardingPanel>
    );
  }

  if (!geographiesDone || (!member && step === "where-you-serve")) {
    const [profile, prompts, allowances] = await Promise.all([
      getOrganizationProfile(organization.id),
      getUsagePrompts(organization.id, organization.type, ["markets"], lang),
      getUnenforcedAllowances(organization.id, ["markets"]),
    ]);
    const basedIn = countries.find(({ code }) => code === profile?.country)?.name ?? profile?.country ?? "";
    return (
      <OnboardingPanel lang={lang} partnerStep={{ current: 1, ...nav }} title={t.whereYouServe.title} description={t.whereYouServe.description}>
        <WhereYouServeForm
          slug={organization.slug}
          organizationId={organization.id}
          partnerType={organization.type}
          basedIn={basedIn}
          countries={countries}
          defaults={geographies}
          marketsPrompt={prompts.markets}
          marketsAllowance={allowances.markets}
          billingHref={billingPath(lang, organization.slug)}
          onboarding
          backHref={partnerStepPath(lang, "company")}
        />
      </OnboardingPanel>
    );
  }

  if (!offerDone || (!member && step === "what-you-offer")) {
    const [prompts, occupations, languages] = await Promise.all([
      getUsagePrompts(organization.id, organization.type, ["listed_occupations"], lang),
      getOccupations(),
      getLanguages(lang),
    ]);
    return (
      <OnboardingPanel lang={lang} partnerStep={{ current: 2, ...nav }} title={t.whatYouOffer.title} description={t.whatYouOffer.description}>
        <WorkforceOfferForm
          slug={organization.slug}
          organizationId={organization.id}
          partnerType={organization.type}
          occupations={occupations}
          industries={industries}
          languages={languages}
          defaults={workforceOfferDefaults(offer)}
          occupationsPrompt={prompts.listed_occupations}
          billingHref={billingPath(lang, organization.slug)}
          onboarding
          backHref={whereYouServePath(lang)}
        />
      </OnboardingPanel>
    );
  }

  if (!commitment.accepted || step === "commitments") {
    const document = await getLegalDocument(COMMITMENT_SLUG);
    if (!document) throw new Error("The employer-pays commitment has no published version");
    const outdated = commitmentOutdated(commitment);
    const owner = organization.role === "owner";
    return (
      <OnboardingPanel
        lang={lang}
        partnerStep={{ current: 3, ...nav }}
        title={t.commitments.title}
        description={
          commitment.accepted
            ? t.commitments.accepted(organization.displayName)
            : outdated
              ? t.commitments.outdated(organization.displayName)
              : t.commitments.open
        }
      >
        {document.isDraft ? (
          <Notice role="note" tone="info">
            {t.commitments.draft}
          </Notice>
        ) : null}
        <CommitmentDocument document={document} outdated={outdated} lang={lang} />
        {commitment.accepted ? (
          member ? null : (
            <StepActions backHref={whatYouOfferPath(lang)}>
              <LinkButton href={partnerStepPath(lang, "ready")} className="min-h-12 sm:min-w-48">
                {t.commitments.continue}
              </LinkButton>
            </StepActions>
          )
        ) : owner ? (
          <CommitmentForm slug={organization.slug} version={document.version} backHref={whatYouOfferPath(lang)} />
        ) : (
          <Notice tone="info" role="status">
            {t.commitments.onlyOwner(organization.displayName)}
          </Notice>
        )}
      </OnboardingPanel>
    );
  }

  if (!twoStepDone) {
    return (
      <OnboardingPanel
        lang={lang}
        partnerStep={{ current: 4, ...nav }}
        title={onboardingStartMessages(lang).security.title}
        description={(organization.role === "owner" ? t.security.owner : t.security.admin)(organization.displayName)}
      >
        <Card padding="lg" elevated className="gap-5">
          <EnrolmentStartForm first next={onboardingPath(lang)} />
        </Card>
      </OnboardingPanel>
    );
  }

  const supplies = organization.type === "staffing_company" || offer.serviceTypes.includes("staffing");
  const [targetDays, outcome, availability, licences] = await Promise.all([
    getReviewTargetDays(),
    review.status === "info_requested" ? getReviewOutcome(organization.id) : null,
    supplies && !member ? readyAvailability(lang, organization, aal, geographies.sourcesFrom, offer.occupations) : null,
    member ? null : readyLicences(lang, organization, aal),
  ]);
  return (
    <PartnerReadyStep
      lang={lang}
      organization={organization}
      manager={!member}
      targetDays={targetDays}
      infoRequested={review.status === "info_requested"}
      infoStep={reopened === undefined ? null : review.infoStep}
      message={outcome?.decision === "request_info" ? outcome.reason : null}
      availability={availability}
      licences={licences}
      staffing={organization.type === "staffing_company"}
      nav={nav}
    />
  );
}

// The available workforce on Ready (FR-K3): a listing names one of the occupations and one of the source countries saved in
// the earlier steps. Listings change at aal2 only, so below it the step asks for the code first.
async function readyAvailability(
  lang: Locale,
  organization: PartnerNextStepProps["organization"],
  aal: "aal1" | "aal2",
  sourcesFrom: readonly string[],
  offered: readonly string[],
) {
  if (aal !== "aal2") {
    return (
      <TextLink standalone href={mfaPath(lang, partnerStepPath(lang, "ready"))}>
        {partnerOnboardingMessages(lang).codeForWorkforce}
      </TextLink>
    );
  }
  const [listings, prompts, rules, countries, occupations, languages] = await Promise.all([
    getWorkforceListings(organization.id),
    getUsagePrompts(organization.id, organization.type, ["workforce_listings"], lang),
    getAvailabilityRules(),
    getCountries(lang),
    getOccupations(),
    getLanguages(lang),
  ]);
  return (
    <AvailabilitySection
      slug={organization.slug}
      organizationId={organization.id}
      partnerType={organization.type}
      canManage
      listings={listings}
      occupations={offered.map((code) => ({ code, name: occupations.find((item) => item.code === code)?.label ?? code }))}
      countries={sourcesFrom.map((code) => ({ code, name: countries.find((item) => item.code === code)?.name ?? code }))}
      languages={languages}
      rules={rules}
      prompt={prompts.workforce_listings}
      billingHref={billingPath(lang, organization.slug)}
      now={new Date().toISOString()}
    />
  );
}

// The licences on Ready (FR-J2), added in place instead of on the workforce profile. Like listings they change at aal2
// only, so below it the step asks for the code first.
async function readyLicences(lang: Locale, organization: PartnerNextStepProps["organization"], aal: "aal1" | "aal2") {
  if (aal !== "aal2") {
    return (
      <TextLink standalone href={mfaPath(lang, partnerStepPath(lang, "ready"))}>
        {partnerOnboardingMessages(lang).codeForLicences}
      </TextLink>
    );
  }
  const [licences, { patterns, maxYears }, countries] = await Promise.all([
    getPartnerLicences(organization.id),
    getLicenceSettings(),
    getCountries(lang),
  ]);
  return (
    <LicencesSection
      slug={organization.slug}
      canManage
      licences={licences}
      countries={countries}
      patterns={patterns}
      maxYears={maxYears}
    />
  );
}

type StepPendingProps = {
  lang: Locale;
  current: number;
  title: string;
  children: React.ReactNode;
};

// A step of the partner journey that is not open yet, or that someone else completes.
function StepPending({ lang, current, title, children }: StepPendingProps) {
  return (
    <OnboardingPanel lang={lang} partnerStep={{ current: current }} title={title}>
      <Notice tone="info" role="status">
        {children}
      </Notice>
      <TextLink standalone href={`/${lang}`}>
        {siteMessages(lang).goToHome}
      </TextLink>
    </OnboardingPanel>
  );
}
