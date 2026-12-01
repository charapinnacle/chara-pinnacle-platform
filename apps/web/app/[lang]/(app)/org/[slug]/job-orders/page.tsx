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
import { jobOrderCopy } from "@/lib/partners/ranking";
import { jobOrderQuery, parseJobOrderParams } from "@/lib/job-orders/search-params";
import { notificationSettingsPath } from "@/lib/routes";
import { JobOrderTabs } from "@/components/layout/section-tabs";

// No employer is named in the title or anywhere in the metadata of the marketplace (NFR-S11).
export const metadata: Metadata = { title: "Job orders", robots: { index: false } };

// The job order marketplace of a recruitment or staffing company (FR-N1, SOP P2-19), rendered per request while release
// 2b is on: the address holds the filters and the page cursor, so a search can be shared and Back restores it. Every
// member of a listed partner reads it; what each job order shows is decided by list_job_orders alone.
export default async function JobOrdersPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/job-orders">) {
  const [{ lang, slug }, rawParams] = await Promise.all([params, searchParams]);
  const [jobOrders, directories] = await Promise.all([isReleased("release_job_orders"), isReleased("release_partner_directories")]);
  if (!jobOrders) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title="Job orders" subject="job orders" />;
  const [occupations, industries, countries] = await Promise.all([getOccupations(), getIndustries(), getCountries()]);
  const { filters, errors } = parseJobOrderParams(rawParams);
  const ignored = Object.values(errors);
  const names = {
    countries: new Map(countries.map(({ code, name }) => [code, name])),
    industries: new Map(industries.map(({ code, name }) => [code, name])),
  };

  return (
    <div className="grid w-full gap-section">
      <PageHeader title="Job orders" breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: "Job orders" }]} />}>
        <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">
          Workforce requirements that employers published for recruitment and staffing companies. Job orders that fit the
          countries you serve and the occupations you list show in full on a paid plan; the others show their title.
        </p>
        <div className="grid justify-items-start">
          {directories ? (
            <HowOrdered
              title="How job orders are ordered"
              paragraphs={[
                "Newest first, by the time the employer published the job order. Job orders published at the same moment keep a fixed order.",
                jobOrderCopy.details,
                jobOrderCopy.payment,
              ]}
            />
          ) : null}
          <TextLink standalone href={notificationSettingsPath(lang, slug)}>
            Email me about new job orders that fit
          </TextLink>
        </div>
      </PageHeader>
      <JobOrderTabs lang={lang} slug={slug} current="job-orders" />

      {ignored.length > 0 ? (
        <Notice tone="warning" role="alert">
          <p className="font-semibold">Some filters were ignored</p>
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
