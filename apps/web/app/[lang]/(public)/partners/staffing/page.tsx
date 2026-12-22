import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AgencyWorkNotice } from "@/components/compliance/agency-work-notice";
import { BoostedRail } from "@/components/boosts/boosted-rail";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { AvailableWorkforceSearch } from "@/components/partners/available-workforce-search";
import { PartnerResults } from "@/components/partners/partner-results";
import { PartnerSearchForm } from "@/components/partners/partner-search-form";
import { agencyWorkRulesFor } from "@/lib/compliance/agency-work";
import { isEmployerMember } from "@/lib/dal/organizations";
import { getAgencyWorkRules, getCountries, getIndustries, getLanguages, getOccupations } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { asLocale } from "@/lib/i18n/locale";
import { partnersDirectoryMessages } from "@/lib/i18n/messages/public/partners-directory";
import { parsePartnerSearchParams, partnerSearchQuery, usesAdvancedFilters } from "@/lib/partners/search-params";
import { RANKING_PATH } from "@/lib/public/navigation";
import { staffingDirectoryMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/partners/staffing">): Promise<Metadata> {
  const { lang } = await params;
  return (await isReleased("release_partner_directories")) ? staffingDirectoryMetadata(lang) : {};
}

// The directory of staffing partners (FR-L2): staffing companies and recruitment companies that also offer staffing,
// rendered per request with the filters and the page cursor in the address, as the recruitment directory. An employer
// also finds the Available workforce search here (FR-K3). Nothing is shown while release 2a is off. While release_boosts
// is on, the boosted companies that match the search have a rail of their own above the results, read apart from them.
export default async function StaffingPartnersPage({ params, searchParams }: PageProps<"/[lang]/partners/staffing">) {
  const [{ lang }, rawParams] = await Promise.all([params, searchParams]);
  if (!(await isReleased("release_partner_directories"))) notFound();
  const locale = asLocale(lang);
  const t = partnersDirectoryMessages(locale);
  const [occupations, industries, countries, languages, employer, agencyRules, boosts] = await Promise.all([
    getOccupations(),
    getIndustries(locale),
    getCountries(locale),
    getLanguages(locale),
    isEmployerMember(),
    getAgencyWorkRules(),
    isReleased("release_boosts"),
  ]);
  const { filters, errors } = parsePartnerSearchParams(rawParams, "staffing", locale);
  const ignored = Object.values(errors);

  return (
    <PageContainer layout="page" className="grid gap-8">
      <PageHeader title={t.staffing.title} className="animate-rise">
        <p className="text-body text-muted-foreground">
          {t.staffing.lead}{" "}
          <TextLink href={`/${lang}/${RANKING_PATH}`}>{t.howRanked}</TextLink>
        </p>
      </PageHeader>

      {employer ? <AvailableWorkforceSearch occupations={occupations} countries={countries} /> : null}

      {ignored.length > 0 ? (
        <Notice tone="warning" role="alert">
          <p className="font-semibold">{t.ignored}</p>
          <ul className="list-disc ps-5">
            {ignored.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </Notice>
      ) : null}

      <PartnerSearchForm
        lang={lang}
        kind="staffing"
        query={partnerSearchQuery({ ...filters, cursor: undefined })}
        occupations={occupations}
        industries={industries}
        countries={countries}
        languages={languages}
        advancedOpen={usesAdvancedFilters(filters)}
      />
      <AgencyWorkNotice rules={agencyWorkRulesFor(agencyRules, filters.destination)} />
      {boosts ? (
        <Suspense key={`boosted-${partnerSearchQuery({ ...filters, cursor: undefined })}`} fallback={null}>
          <BoostedRail lang={lang} kind="staffing" filters={filters} />
        </Suspense>
      ) : null}
      <Suspense key={partnerSearchQuery(filters)} fallback={<LoadingSkeleton rows={5} />}>
        <PartnerResults lang={lang} kind="staffing" filters={filters} />
      </Suspense>
    </PageContainer>
  );
}
