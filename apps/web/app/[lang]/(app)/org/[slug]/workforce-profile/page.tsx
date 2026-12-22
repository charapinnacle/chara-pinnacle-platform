import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { TextLink } from "@/components/forms/text-link";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { AvailabilitySection } from "@/components/organization/availability-section";
import { CommitmentGate } from "@/components/organization/commitment-gate";
import { LicencesSection } from "@/components/organization/licences-section";
import { StandardTermsForm, TrackRecordForm } from "@/components/organization/terms-and-record-forms";
import { ModerationNotice } from "@/components/organization/moderation-notice";
import { ProfileSection, type ProfileSectionLink } from "@/components/organization/profile-sections";
import { ProfileTabs } from "@/components/organization/profile-tabs";
import { WhereYouServeForm } from "@/components/organization/where-you-serve-form";
import { WorkforceOfferForm } from "@/components/organization/workforce-offer-form";
import { getCommitmentBlock } from "@/lib/dal/commitment";
import { getOrganizationGeographies } from "@/lib/dal/geographies";
import { getLicenceSettings, getPartnerLicences } from "@/lib/dal/licences";
import { getOrganizationProfile } from "@/lib/dal/organizations";
import { listMyAppeals } from "@/lib/dal/appeals";
import { getPartnerProfileModeration } from "@/lib/dal/partner-profile";
import { getCountries, getCurrencies, getIndustries, getLanguages, getOccupations, type ReferenceItem } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { getUnenforcedAllowances, getUsagePrompts } from "@/lib/dal/usage";
import { getAvailabilityRules, getListingCounts, getWorkforceListings } from "@/lib/dal/workforce-availability";
import { getPartnerKind, getWorkforceOffer, workforceOfferDefaults } from "@/lib/dal/workforce-offer";
import { getOwnStandardTerms, getOwnTrackRecord, getPublicTermsAndRecord } from "@/lib/dal/partner-terms";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { workforceGeographiesMessages } from "@/lib/i18n/messages/network/workforce-geographies";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import { workforceProfileMessages } from "@/lib/i18n/messages/network/workforce-profile";
import { standardTermsLines, trackRecordLines } from "@/lib/partners/terms-and-record";
import { billingPath, boostPath, workforceProfilePath, workforceProfilePreviewPath } from "@/lib/routes";
import { partnerTypeSchema, type PartnerType } from "@/lib/validation/sign-up";
import type { AvailabilityRules } from "@/lib/validation/workforce-availability";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/workforce-profile">): Promise<Metadata> {
  return { title: workforceProfileMessages((await params).lang).title, robots: { index: false } };
}

// The licences, read with the page (the section menu says whether one is added); their settings in a boundary of their own.
async function Licences({
  slug,
  canManage,
  countries,
  initialCountry,
  profilePath,
  licences,
}: {
  licences: Awaited<ReturnType<typeof getPartnerLicences>>;
  slug: string;
  canManage: boolean;
  countries: ReferenceItem[];
  initialCountry: string | null;
  profilePath: string;
}) {
  const { patterns, maxYears } = await getLicenceSettings();
  return (
    <LicencesSection
      slug={slug}
      canManage={canManage}
      licences={licences}
      countries={countries}
      patterns={patterns}
      maxYears={maxYears}
      initialCountry={initialCountry}
      profilePath={profilePath}
      key={initialCountry ?? ""}
    />
  );
}

function Lines({ lines, empty }: { lines: string[]; empty: string }) {
  if (lines.length === 0) return <p className="text-body text-muted-foreground">{empty}</p>;
  return (
    <ul className="grid gap-1 text-body">
      {lines.map((line) => (
        <li key={line} className="break-words">
          {line}
        </li>
      ))}
    </ul>
  );
}

// The standard terms, read in their own boundary with the currencies and the fee models of the company's kind; a member
// reads them without the form.
async function StandardTerms({
  organization,
  slug,
  canManage,
  lang,
}: {
  organization: { id: string; type: string };
  slug: string;
  canManage: boolean;
  lang: Locale;
}) {
  const [terms, currencies, kind] = await Promise.all([
    getOwnStandardTerms(organization.id),
    getCurrencies(lang),
    getPartnerKind(organization),
  ]);
  if (!canManage) {
    return <Lines lines={terms ? standardTermsLines(terms, lang) : []} empty={workforceProfileMessages(lang).noTerms} />;
  }
  return <StandardTermsForm slug={slug} kind={kind} terms={terms} currencies={currencies} />;
}

// The stated track record, with the hires counted on the platform, which the company cannot change.
async function TrackRecord({
  organizationId,
  slug,
  countries,
  canManage,
  lang,
}: {
  organizationId: string;
  slug: string;
  countries: ReferenceItem[];
  canManage: boolean;
  lang: Locale;
}) {
  const t = workforceProfileMessages(lang);
  const [record, counted] = await Promise.all([getOwnTrackRecord(organizationId), getPublicTermsAndRecord(slug)]);
  return (
    <div className="grid gap-4">
      <p className="text-body">
        <span className="font-semibold">{t.hires(counted?.record.platformHires ?? 0)}</span>{" "}
        <span className="text-muted-foreground">{t.hiresNote}</span>
      </p>
      {canManage ? (
        <TrackRecordForm
          slug={slug}
          placementsLastYear={record.placementsLastYear}
          countriesPlaced={record.countriesPlaced}
          countries={countries}
        />
      ) : (
        <Lines lines={counted ? trackRecordLines(counted.record, lang) : []} empty={t.noRecord} />
      )}
    </div>
  );
}

// The availability listings are read in their own boundary too; a listing names one of the occupations and one of the
// source countries of the profile above.
async function Availability({
  organizationId,
  listings,
  partnerType,
  slug,
  canManage,
  occupations,
  countries,
  languages,
  rules,
  billingHref,
  lang,
}: {
  listings: Awaited<ReturnType<typeof getWorkforceListings>>;
  organizationId: string;
  partnerType: PartnerType;
  slug: string;
  canManage: boolean;
  occupations: ReferenceItem[];
  countries: ReferenceItem[];
  languages: ReferenceItem[];
  rules: AvailabilityRules;
  billingHref: string;
  lang: Locale;
}) {
  const prompts = await getUsagePrompts(organizationId, partnerType, ["workforce_listings"], lang);
  return (
    <AvailabilitySection
      slug={slug}
      organizationId={organizationId}
      partnerType={partnerType}
      canManage={canManage}
      listings={listings}
      occupations={occupations}
      languages={languages}
      countries={countries}
      rules={rules}
      prompt={prompts.workforce_listings}
      billingHref={billingHref}
      now={new Date().toISOString()}
    />
  );
}

// The workforce profile of a recruitment or staffing company: where it serves (FR-K1) and what it offers (FR-K2), changed
// after onboarding by the owner or an admin (at aal2, as on every organisation page); a member reads it. The licences it
// holds per country (FR-J2) are recorded here too, for staff only, and the workforce it can supply (FR-K3). Release 2a
// only. While release_boosts is on it links to the boost page. ?licence=<country> opens the licence form for that country (the prompt after saving Where you serve, FR-K1 AC8).
export default async function WorkforceProfilePage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/workforce-profile">) {
  const [{ lang: rawLang, slug }, { licence }] = await Promise.all([params, searchParams]);
  const lang = asLocale(rawLang);
  const t = workforceProfileMessages(lang);
  if (!(await isReleased("release_partner_directories"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title={t.title} subject="details" />;
  const partnerType = partnerTypeSchema.parse(organization.type);
  const [
    geographies,
    prompts,
    profile,
    countries,
    offer,
    occupations,
    industries,
    languages,
    commitment,
    availabilityRules,
    moderation,
    allowances,
    licences,
    listings,
    boosts,
  ] = await Promise.all([
    getOrganizationGeographies(organization.id),
    getUsagePrompts(organization.id, partnerType, ["markets", "listed_occupations"], lang),
    getOrganizationProfile(organization.id),
    getCountries(lang),
    getWorkforceOffer(organization.id),
    getOccupations(),
    getIndustries(lang),
    getLanguages(lang),
    getCommitmentBlock(organization.id),
    getAvailabilityRules(),
    getPartnerProfileModeration(organization.id),
    getUnenforcedAllowances(organization.id, ["markets"]),
    getPartnerLicences(organization.id),
    getWorkforceListings(organization.id),
    isReleased("release_boosts"),
  ]);
  const appeal = moderation.decision ? await listMyAppeals(moderation.decision.id) : null;
  const billingHref = billingPath(lang, slug);
  const nameOf = (code: string) => countries.find((country) => country.code === code)?.name ?? code;
  // Not awaited: the profile forms show the warning about listings once the counts arrive.
  const listingCounts = organization.role === "member" ? null : getListingCounts(organization.id);
  const basedIn = profile ? nameOf(profile.country) : "";
  const named = (items: readonly { code: string; name: string }[], codes: string[]) =>
    codes.map((code) => items.find((item) => item.code === code)?.name ?? code);
  const labels = workforceOfferLabels(lang);
  const geo = workforceGeographiesMessages(lang);
  const recruits = partnerType === "recruitment_company";
  const offerTerms = [
    {
      term: t.terms.occupations,
      values: offer.occupations.map((code) => occupations.find((item) => item.code === code)?.label ?? code),
    },
    { term: t.terms.industries, values: named(industries, offer.industries) },
    { term: t.terms.languages, values: named(languages, offer.languages) },
    {
      term: recruits ? t.terms.recruitmentType : t.terms.supplyType,
      values: offer.recruitmentType ? [labels.recruitmentTypes[offer.recruitmentType]] : [],
    },
    {
      term: t.terms.staffingTypes,
      values: offer.serviceTypes.flatMap((service) => (service === "staffing" ? [] : [labels.staffingTypes[service]])),
    },
    { term: t.terms.companySize, values: offer.sizeBand ? [labels.sizeBands[offer.sizeBand]] : [] },
    { term: t.terms.yearFounded, values: offer.foundedYear === null ? [] : [String(offer.foundedYear)] },
  ];
  const availabilityTitle = recruits ? t.sections.recruitingCapacity : t.sections.availableWorkforce;

  const sections: ProfileSectionLink[] = [
    {
      headingId: "where-you-serve-heading",
      title: t.sections.whereYouServe,
      status: geographies.sourcesFrom.length > 0 && geographies.servesMarket.length > 0 ? "done" : "todo",
    },
    {
      headingId: "what-you-offer-heading",
      title: t.sections.whatYouOffer,
      status: offer.occupations.length > 0 && offer.recruitmentType ? "done" : "todo",
    },
    { headingId: "licences-heading", title: t.sections.licences, status: licences.length > 0 ? "done" : "todo" },
    {
      headingId: "availability-heading",
      title: availabilityTitle,
      // A staffing company lists its workforce before the review (private.partner_profile_missing); for a recruitment company
      // it is optional.
      status: listings.length > 0 ? "done" : partnerType === "staffing_company" ? "todo" : "optional",
    },
    { headingId: "terms-heading", title: t.sections.standardTerms, status: "optional" },
    { headingId: "track-record-heading", title: t.sections.trackRecord, status: "optional" },
  ];

  return (
    <div className="grid w-full max-w-6xl gap-section">
      <PageHeader
        title={t.title}
        description={t.description}
        breadcrumb={<Breadcrumbs items={[{ label: organization.displayName }, { label: t.title }]} />}
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <TextLink standalone href={workforceProfilePreviewPath(lang, slug)}>
            {t.previewLink}
          </TextLink>
          {boosts ? (
            <TextLink standalone href={boostPath(lang, slug)}>
              {t.boostLink}
            </TextLink>
          ) : null}
        </div>
      </PageHeader>
      <ModerationNotice lang={lang} moderation={moderation} appeal={appeal} />
      {commitment ? (
        <CommitmentGate
          slug={slug}
          owner={organization.role === "owner"}
          commitment={commitment}
          reasonId="commitment-reason"
          lang={lang}
        />
      ) : null}
      <ProfileTabs
        key={typeof licence === "string" ? licence : ""}
        sections={sections}
        initial={typeof licence === "string" ? "licences-heading" : undefined}
      >
        <ProfileSection
          lang={lang}
          headingId="where-you-serve-heading"
          title={t.sections.whereYouServe}
          description={t.whereYouServeDescription}
        >
          {organization.role === "member" ? (
            <dl className="grid gap-4">
              {[
                { term: geo.basedIn, codes: profile ? [profile.country] : [] },
                { term: geo.sourcesQuestion, codes: geographies.sourcesFrom },
                { term: geo.servedQuestion[partnerType], codes: geographies.servesMarket },
              ].map(({ term, codes }) => (
                <div key={term} className="grid gap-1">
                  <dt className="text-small font-semibold">{term}</dt>
                  <dd className="text-body">{codes.length === 0 ? geo.noCountries : codes.map(nameOf).join(", ")}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <WhereYouServeForm
              slug={slug}
              organizationId={organization.id}
              partnerType={partnerType}
              basedIn={basedIn}
              countries={countries}
              defaults={geographies}
              marketsPrompt={prompts.markets}
              marketsAllowance={allowances.markets}
              billingHref={billingHref}
              onboarding={false}
              listingCounts={listingCounts?.then((counts) => counts.countries)}
              profilePath={workforceProfilePath(lang, slug)}
            />
          )}
        </ProfileSection>
        <ProfileSection
          lang={lang}
          headingId="what-you-offer-heading"
          title={t.sections.whatYouOffer}
          description={recruits ? t.offerRecruitDescription : t.offerSupplyDescription}
        >
          {organization.role === "member" ? (
            <dl className="grid gap-4">
              {offerTerms.map(({ term, values }) => (
                <div key={term} className="grid gap-1">
                  <dt className="text-small font-semibold">{term}</dt>
                  <dd className="text-body">{values.length === 0 ? t.notGiven : values.join(", ")}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <WorkforceOfferForm
              slug={slug}
              organizationId={organization.id}
              partnerType={partnerType}
              occupations={occupations}
              industries={industries}
              languages={languages}
              defaults={workforceOfferDefaults(offer)}
              occupationsPrompt={prompts.listed_occupations}
              billingHref={billingHref}
              onboarding={false}
              listingCounts={listingCounts?.then((counts) => counts.occupations)}
            />
          )}
        </ProfileSection>
        <ProfileSection
          lang={lang}
          headingId="licences-heading"
          title={t.sections.licences}
          description={recruits ? t.licencesRecruitDescription : t.licencesSupplyDescription}
        >
          <Suspense fallback={<LoadingSkeleton rows={2} />}>
            <Licences
              licences={licences}
              slug={slug}
              canManage={organization.role !== "member"}
              countries={countries}
              initialCountry={typeof licence === "string" && countries.some(({ code }) => code === licence) ? licence : null}
              profilePath={workforceProfilePath(lang, slug)}
            />
          </Suspense>
        </ProfileSection>
        <ProfileSection
          lang={lang}
          headingId="availability-heading"
          title={availabilityTitle}
          description={(recruits ? t.availabilityRecruitDescription : t.availabilitySupplyDescription)(availabilityRules.staleDays)}
        >
          <Suspense fallback={<LoadingSkeleton rows={2} />}>
            <Availability
              lang={lang}
              organizationId={organization.id}
              listings={listings}
              partnerType={partnerType}
              slug={slug}
              canManage={organization.role !== "member"}
              occupations={offer.occupations.map((code) => ({
                code,
                name: occupations.find((item) => item.code === code)?.label ?? code,
              }))}
              countries={geographies.sourcesFrom.map((code) => ({ code, name: nameOf(code) }))}
              languages={languages}
              rules={availabilityRules}
              billingHref={billingHref}
            />
          </Suspense>
        </ProfileSection>
        <ProfileSection
          lang={lang}
          headingId="terms-heading"
          title={t.sections.standardTerms}
          optional
          description={t.termsDescription}
        >
          <Suspense fallback={<LoadingSkeleton rows={2} />}>
            <StandardTerms organization={organization} slug={slug} canManage={organization.role !== "member"} lang={lang} />
          </Suspense>
        </ProfileSection>
        <ProfileSection
          lang={lang}
          headingId="track-record-heading"
          title={t.sections.trackRecord}
          optional
          description={t.recordDescription}
        >
          <Suspense fallback={<LoadingSkeleton rows={2} />}>
            <TrackRecord
              organizationId={organization.id}
              slug={slug}
              countries={countries}
              canManage={organization.role !== "member"}
              lang={lang}
            />
          </Suspense>
        </ProfileSection>
      </ProfileTabs>
    </div>
  );
}
