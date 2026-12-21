import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { DetailList } from "@/components/layout/detail-list";
import { PageHeader } from "@/components/layout/page-header";
import { OrgLogo } from "@/components/organization/org-logo";
import { ImmigrationNotice } from "@/components/public/immigration-notice";
import { getCountries, getIndustries, getLanguages, type ReferenceItem } from "@/lib/dal/reference";
import { formatDate, workerCount } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { workforceCommitmentMessages } from "@/lib/i18n/messages/network/workforce-commitment";
import { workforceOfferLabels } from "@/lib/i18n/messages/network/workforce-offer-labels";
import { partnersProfileMessages } from "@/lib/i18n/messages/public/partners-profile";
import { rich } from "@/lib/i18n/rich";
import { publicWebsite } from "@/lib/jobs/presentation";
import type { Named, PartnerProfile } from "@/lib/partners/profile";
import { standardTermsLines, trackRecordLines, type StandardTerms, type TrackRecord } from "@/lib/partners/terms-and-record";
import { loginPath, partnerProfilePath } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { skillsText } from "@/lib/workforce/skills";

type PartnerProfileViewProps = {
  lang: string;
  profile: PartnerProfile;
  // The viewer's actions (FR-K4 AC4) or the preview banner; the page that owns the viewer decides.
  actions?: React.ReactNode;
  banner?: React.ReactNode;
  termsAndRecord?: { terms: StandardTerms | null; record: TrackRecord } | null;
  logoPath?: string | null;
};

// The names come from the database in English; the reader's language names each code, and a code it does not know keeps
// the English name.
function namer(items: readonly ReferenceItem[]) {
  const byCode = new Map(items.map((item) => [item.code, item.name]));
  return (item: Named) => byCode.get(item.code) ?? item.name;
}

function ProfileSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="grid gap-3">
      <h2 id={`${id}-heading`} className="text-h2">
        {title}
      </h2>
      {children}
    </section>
  );
}

// The CHARA Workforce Profile of a listed partner (FR-K4, spec section 17), shared by the public page and the members'
// preview. The partner's own structured data is shown, its stated record labelled as such, and the one platform figure is
// the hires counted from selected responses: no badge, rating, ranking or word of verification [d2.5, d2.6], and no
// member, contact detail or licence (DATA_MODEL.md section 10).
export async function PartnerProfileView({ lang, profile, actions, banner, termsAndRecord, logoPath = null }: PartnerProfileViewProps) {
  const locale = asLocale(lang);
  const t = partnersProfileMessages(locale).view;
  const labels = workforceOfferLabels(locale);
  const [countries, industries, languages] = await Promise.all([getCountries(locale), getIndustries(locale), getLanguages(locale)]);
  const [country, industry, language] = [namer(countries), namer(industries), namer(languages)];
  const list = (items: readonly Named[], name: (item: Named) => string) =>
    items.length === 0 ? t.noneListed : items.map(name).join(t.listSeparator);
  const kind = formsMessages(locale).organizationTypes[profile.type];
  const website = publicWebsite(profile.website);
  const staffingTypes = profile.serviceTypes.flatMap((service) => (service === "staffing" ? [] : [labels.staffingTypes[service]]));
  const dated = (text: (date: string) => string, iso: string) =>
    rich(text(formatDate(iso, locale)), { time: (chunk) => <time dateTime={iso}>{chunk}</time> });
  const overview = [
    ...(profile.recruitmentType
      ? [{ label: profile.type === "recruitment_company" ? t.recruitmentType : t.supplyType, value: labels.recruitmentTypes[profile.recruitmentType] }]
      : []),
    ...(staffingTypes.length > 0 ? [{ label: t.staffingTypes, value: staffingTypes.join(t.listSeparator) }] : []),
    ...(profile.foundedYear !== null ? [{ label: t.yearsOperating, value: t.operatingSince(profile.foundedYear) }] : []),
    ...(profile.sizeBand ? [{ label: t.companySize, value: labels.sizeBands[profile.sizeBand] }] : []),
    ...(website
      ? [
          {
            label: t.website,
            value: (
              <TextLink href={website.href} target="_blank" rel="nofollow noopener noreferrer" prefetch={false} className="break-all">
                <span dir="ltr">{website.label}</span>
                <span className="sr-only"> {formsMessages(locale).opensInNewTab}</span>
              </TextLink>
            ),
          },
        ]
      : []),
  ];
  const record = termsAndRecord ? trackRecordLines(termsAndRecord.record, locale) : [];

  return (
    <div className="@container grid gap-8">
      {banner}
      <article className={cn("grid gap-8", actions && "@4xl:grid-cols-[minmax(0,1fr)_20rem] @4xl:gap-x-12")}>
        <PageHeader
          title={profile.displayName}
          breadcrumb={logoPath ? <OrgLogo name={profile.displayName} path={logoPath} size="lg" /> : undefined}
          className="animate-rise gap-3 @4xl:col-start-1"
        >
          <p className="text-body break-words text-muted-foreground">
            {t.kindBasedIn(kind, country(profile.basedIn))}
          </p>
        </PageHeader>

        {actions ? (
          <div className="@4xl:col-start-2 @4xl:row-span-2 @4xl:row-start-1">
            <Card elevated padding="lg" className="animate-rise gap-4 @4xl:sticky @4xl:top-8">
              {actions}
            </Card>
          </div>
        ) : null}

        <div className="grid content-start gap-10 @4xl:col-start-1">
          <ProfileSection id="profile-overview" title={t.overview}>
            {profile.description ? (
              <p className="max-w-[65ch] leading-7 break-words whitespace-pre-line">{profile.description}</p>
            ) : null}
            {overview.length > 0 ? <DetailList items={overview} /> : null}
          </ProfileSection>

          <ProfileSection id="profile-where" title={t.whereWeServe}>
            <DetailList
              items={[
                { label: t.basedIn, value: country(profile.basedIn) },
                { label: t.sourcesFrom, value: list(profile.sourceCountries, country) },
                { label: t.served[profile.type], value: list(profile.servedCountries, country) },
              ]}
            />
            {profile.updatedAt ? (
              <p className="text-small text-muted-foreground">
                {dated(t.lastUpdated, profile.updatedAt)}
              </p>
            ) : null}
          </ProfileSection>

          <ProfileSection id="profile-offer" title={t.industriesAndOccupations}>
            <DetailList
              items={[
                { label: t.industries, value: list(profile.industries, industry) },
                { label: t.occupations, value: list(profile.occupations, (item) => item.name) },
              ]}
            />
          </ProfileSection>

          <ProfileSection id="profile-capacity" title={t.workforceCapacity}>
            {profile.listings === null ? (
              <p className="text-body text-muted-foreground">
                {rich(t.signInToSee, {
                  link: (chunk) => <TextLink href={loginPath(lang, partnerProfilePath(lang, profile.slug))}>{chunk}</TextLink>,
                })}
              </p>
            ) : profile.listings.length === 0 ? (
              <p className="text-body text-muted-foreground">{t.noAvailability}</p>
            ) : (
              <ul className="grid gap-3">
                {profile.listings.map((listing) => (
                  <li
                    key={`${listing.occupation}-${listing.sourceCountry}`}
                    className="grid gap-1 rounded-xl border bg-card p-card"
                  >
                    <p className="font-medium break-words">
                      {t.listingTitle(listing.occupation, country({ code: listing.sourceCountryCode, name: listing.sourceCountry }))}
                    </p>
                    <p className="text-body">
                      {dated(
                        (date) => t.listingLine(workerCount(listing.available, locale), workerCount(listing.monthlyCapacity, locale), date),
                        listing.availableFrom,
                      )}
                    </p>
                    {skillsText(listing.skills, locale) ? <p className="text-body break-words">{skillsText(listing.skills, locale)}</p> : null}
                    <p className="text-small text-muted-foreground">
                      {dated(t.confirmedOn, listing.confirmedAt)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </ProfileSection>

          {termsAndRecord ? (
            <>
              <ProfileSection id="profile-terms" title={t.standardTerms}>
                {termsAndRecord.terms ? (
                  <ul className="grid gap-1 text-body">
                    {standardTermsLines(termsAndRecord.terms, locale).map((line) => (
                      <li key={line} className="break-words">
                        {line}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-body text-muted-foreground">{t.noStandardTerms}</p>
                )}
                <p className="text-small text-muted-foreground">{t.feeInResponse}</p>
              </ProfileSection>
              <ProfileSection id="profile-record" title={t.trackRecord}>
                <p className="text-body">
                  {rich(t.platformHires(termsAndRecord.record.platformHires), {
                    count: (chunk) => <span className="font-semibold">{chunk}</span>,
                  })}
                </p>
                {record.length > 0 ? (
                  <div className="grid gap-1">
                    <p className="text-small font-medium text-muted-foreground">{t.statedByCompany}</p>
                    <ul className="grid gap-1 text-body">
                      {record.map((line) => (
                        <li key={line} className="break-words">
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </ProfileSection>
            </>
          ) : null}

          {profile.languages.length > 0 ? (
            <ProfileSection id="profile-languages" title={t.languages}>
              <p className="text-body">{list(profile.languages, language)}</p>
            </ProfileSection>
          ) : null}

          {profile.commitmentCurrent ? (
            <ProfileSection id="profile-commitment" title={t.commitment}>
              <p className="max-w-[65ch] text-body">
                {workforceCommitmentMessages(locale).workersNeverPay}. {t.commitmentAccepted(profile.displayName)}
              </p>
              <TextLink standalone href={`/${lang}/legal/employer-pays-commitment`}>
                {t.readCommitment}
              </TextLink>
            </ProfileSection>
          ) : null}

          <ImmigrationNotice lang={lang} />
        </div>
      </article>
    </div>
  );
}
