import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalEntityForm } from "@/components/billing/legal-entity-form";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { CompanyPageSwitch } from "@/components/organization/company-page-switch";
import { LogoSection } from "@/components/organization/logo-section";
import { OrgLogo } from "@/components/organization/org-logo";
import { ProfileForm } from "@/components/organization/profile-form";
import { organizationCrumb } from "@/lib/app/navigation";
import { getBillingState } from "@/lib/dal/billing";
import { followerCountText } from "@/lib/connections/access";
import { getCompanyPageEnabled } from "@/lib/dal/company-page";
import { getFollowerCount } from "@/lib/dal/connections";
import { getOwnLogoPath } from "@/lib/dal/organization-logos";
import { getOrganizationProfile } from "@/lib/dal/organizations";
import { getPartnerReview } from "@/lib/dal/partner-review";
import { getCountries, getIndustries } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { orgProfileMessages } from "@/lib/i18n/messages/company/org-profile";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { billingPath, companyPagePath } from "@/lib/routes";
import { identifierKindLabelIn } from "@/lib/validation/organization";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/profile">): Promise<Metadata> {
  const { lang } = await params;
  return { title: orgProfileMessages(lang).title, robots: { index: false } };
}

// The company details an owner or admin entered at registration (FR-A2, FR-J1), at aal2 like every other page that changes
// the organisation. An employer's identifier is shown only: the owner records it on the billing page, where it decides the
// trial, and the same lock applies to it and to the legal name. A recruitment or staffing company keeps its details here
// once onboarding is over (release 2a only), and its owner corrects the identifier here too: a change of the legal name or
// the identifier of a listed company returns it to review (FR-J4 AC9, the trigger organizations_return_to_review), a
// change of the display name, website or description does not.
export default async function OrganizationProfilePage({ params }: PageProps<"/[lang]/org/[slug]/profile">) {
  const { lang: pageLang, slug } = await params;
  const lang = asLocale(pageLang);
  const t = orgProfileMessages(lang);
  const { organization } = await requireOrgRole(lang, slug, "admin", { hideFromOutsiders: true, partner: "either" });
  const partner = organization.type !== "employer";
  if (partner && !(await isReleased("release_partner_directories"))) notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.title} subject="details" />;
  const [profile, billing, countries, industries, companyPageReleased, review, logoPath] = await Promise.all([
    getOrganizationProfile(organization.id),
    getBillingState(organization.id),
    getCountries(lang),
    getIndustries(lang),
    isReleased("release_partner_directories"),
    partner ? getPartnerReview(organization.id) : null,
    getOwnLogoPath(organization.id),
  ]);
  // The switch of the public company page of an employer (FR-K5) belongs to release 2a and stays hidden until it is on.
  const [companyPageEnabled, followers] = companyPageReleased && !partner
    ? await Promise.all([getCompanyPageEnabled(organization.id), getFollowerCount(organization.id)])
    : [null, null];
  if (!profile) notFound();
  const identifier = billing.identifier
    ? `${identifierKindLabelIn(billing.identifier_kind ?? "", lang) ?? t.identifierFallback}: ${billing.identifier}.`
    : t.noIdentifier;
  const listed = review !== null && review.listedAt !== null && review.status !== "declined";
  const owner = organization.role === "owner";
  const countryName = countries.find((country) => country.code === profile.country)?.name;
  const links: [string, string][] = [
    ["logo", t.sections.logo],
    ["details", t.sections.details],
    ...(companyPageEnabled !== null ? ([["company-page", t.sections.companyPage]] as [string, string][]) : []),
    ["identifier", t.sections.identifier],
  ];
  const card = "scroll-mt-6 gap-4 rounded-2xl";

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        description={partner ? t.descriptionPartner : t.descriptionEmployer}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.title }]} />}
      />

      <Card padding="lg" elevated className="flex flex-row flex-wrap items-center gap-4 rounded-2xl">
        <OrgLogo name={organization.displayName} path={logoPath} size="md" />
        <div className="grid min-w-0 flex-1 gap-0.5">
          <p className="text-h3 wrap-anywhere">{organization.displayName}</p>
          <p className="text-body text-muted-foreground">
            {[formsMessages(lang).organizationTypes[organization.type], [profile.city, countryName].filter(Boolean).join(", ")]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      </Card>

      {listed ? (
        <Notice tone="info">{t.listedNotice(organization.displayName)}</Notice>
      ) : null}

      <div className="grid items-start gap-page xl:grid-cols-[minmax(0,1fr)_22rem]">
        <nav aria-label={t.profileSections} className="hidden xl:sticky xl:top-24 xl:col-start-2 xl:row-start-1 xl:block">
          <Card padding="lg" elevated className="gap-1 rounded-2xl">
            <p className="text-small font-medium text-muted-foreground">{t.onThisPage}</p>
            <ul className="grid">
              {links.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="block rounded-sm py-1 text-body hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </nav>

        <div className="grid min-w-0 gap-page xl:col-start-1 xl:row-start-1">
          <Card id="logo" padding="lg" elevated className={card}>
            <LogoSection slug={slug} name={organization.displayName} path={logoPath} />
          </Card>
          <Card as="section" id="details" aria-labelledby="details-heading" padding="lg" elevated className={card}>
            <h2 id="details-heading" className="text-h2">
              {t.sections.details}
            </h2>
            <ProfileForm
              slug={slug}
              defaults={profile}
              legalNameLocked={billing.identifier_locked}
              countries={countries}
              industries={industries}
              partner={partner}
            />
          </Card>
          {companyPageEnabled !== null ? (
            <Card as="section" id="company-page" aria-labelledby="company-page-heading" padding="lg" elevated className={card}>
              <h2 id="company-page-heading" className="text-h2">
                {t.sections.companyPage}
              </h2>
              <CompanyPageSwitch slug={slug} enabled={companyPageEnabled} pageHref={companyPagePath(lang, slug)} />
              {followers ? (
                <p className="text-body text-muted-foreground">
                  {followerCountText(followers, lang)}. {t.onlyNumber}
                </p>
              ) : null}
            </Card>
          ) : null}
          <Card as="section" id="identifier" aria-labelledby="identifier-heading" padding="lg" elevated className={card}>
            <h2 id="identifier-heading" className="text-h2">
              {t.sections.identifier}
            </h2>
            <p className="text-body text-muted-foreground">
              {identifier}{" "}
              {billing.identifier_locked
                ? t.identifierLocked
                : partner
                  ? owner
                    ? t.youCorrectHere
                    : t.ownerCorrectsHere
                  : owner
                    ? t.youRecordOnBilling
                    : t.ownerRecordsOnBilling}
            </p>
            {!billing.identifier_locked && owner && partner ? (
              <LegalEntityForm
                slug={slug}
                defaults={{ identifier: billing.identifier ?? "", identifierKind: billing.identifier_kind ?? "" }}
              />
            ) : null}
            {!billing.identifier_locked && owner && !partner ? (
              <TextLink standalone href={billingPath(lang, slug)}>
                {t.goToBilling}
              </TextLink>
            ) : null}
          </Card>
        </div>
      </div>
    </div>
  );
}
