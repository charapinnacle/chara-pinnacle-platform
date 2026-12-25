import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { JobOrderFilterForm } from "@/components/job-orders/job-order-filter-form";
import { JobOrderResults } from "@/components/job-orders/job-order-results";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { HowOrdered } from "@/components/layout/how-ordered";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { organizationCrumb } from "@/lib/app/navigation";
import { getCountries, getIndustries, getOccupations } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobOrderMessages } from "@/lib/i18n/messages/network/job-orders";
import { jobOrderCopy } from "@/lib/partners/ranking";
import { jobOrderQuery, parseJobOrderParams } from "@/lib/job-orders/search-params";
import { notificationSettingsPath } from "@/lib/routes";
import { JobOrderTabs } from "@/components/layout/section-tabs";

// No employer is named in the title or anywhere in the metadata of the marketplace (NFR-S11).
export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/job-orders">): Promise<Metadata> {
  return { title: jobOrderMessages((await params).lang).jobOrders, robots: { index: false } };
}

// The job order marketplace of a recruitment or staffing company (FR-N1, SOP P2-19), rendered per request while release
// 2b is on: the address holds the filters and the page cursor, so a search can be shared and Back restores it. Every
// member of a listed partner reads it; what each job order shows is decided by list_job_orders alone.
export default async function JobOrdersPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/job-orders">) {
  const [{ lang: langParam, slug }, rawParams] = await Promise.all([params, searchParams]);
  const lang = asLocale(langParam);
  const t = jobOrderMessages(lang);
  const [jobOrders, directories] = await Promise.all([isReleased("release_job_orders"), isReleased("release_partner_directories")]);
  if (!jobOrders) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title={t.jobOrders} subject="job orders" />;
  const [occupations, industries, countries] = await Promise.all([getOccupations(), getIndustries(lang), getCountries(lang)]);
  const { filters, errors } = parseJobOrderParams(rawParams, lang);
  const ignored = Object.values(errors);
  const names = {
    countries: new Map(countries.map(({ code, name }) => [code, name])),
    industries: new Map(industries.map(({ code, name }) => [code, name])),
  };

  return (
    <div className="grid w-full gap-section">
      <PageHeader title={t.jobOrders} breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.jobOrders }]} />}>
        <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">{t.intro}</p>
        <div className="grid justify-items-start">
          {directories ? (
            <HowOrdered
              title={t.howOrdered}
              paragraphs={[
                t.newestFirst,
                jobOrderCopy.details,
                jobOrderCopy.payment,
              ]}
            />
          ) : null}
          <TextLink standalone href={notificationSettingsPath(lang, slug)}>
            {t.emailMe}
          </TextLink>
        </div>
      </PageHeader>
      <JobOrderTabs lang={lang} slug={slug} current="job-orders" />

      {ignored.length > 0 ? (
        <Notice tone="warning" role="alert">
          <p className="font-semibold">{t.filtersIgnored}</p>
          <ul className="list-disc ps-5">
            {ignored.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </Notice>
      ) : null}

      <JobOrderFilterForm
        lang={lang}
        slug={slug}
        query={jobOrderQuery({ ...filters, cursor: undefined })}
        occupations={occupations}
        industries={industries}
        countries={countries}
      />
      <Suspense key={jobOrderQuery(filters)} fallback={<LoadingSkeleton rows={5} />}>
        <JobOrderResults
          lang={lang}
          slug={slug}
          organizationId={organization.id}
          filters={filters}
          names={names}
          canManage={organization.role !== "member"}
        />
      </Suspense>
    </div>
  );
}
