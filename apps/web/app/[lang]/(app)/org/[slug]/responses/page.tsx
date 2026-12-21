import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { MyResponseList } from "@/components/responses/my-response-list";
import { organizationCrumb } from "@/lib/app/navigation";
import { getCountries } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { responsePageMessages } from "@/lib/i18n/messages/network/response-pages";
import { ResponseTabs } from "@/components/layout/section-tabs";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/responses">): Promise<Metadata> {
  return { title: responsePageMessages((await params).lang).responses, robots: { index: false } };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// The responses a recruitment or staffing company sent (FR-O2 pages, NFR-U4), for every member while release 2b is on,
// rendered per request with the page in the address.
export default async function ResponsesPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/responses">) {
  const [{ lang: langParam, slug }, raw] = await Promise.all([params, searchParams]);
  const lang = asLocale(langParam);
  const t = responsePageMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  const submissions = await isReleased("release_candidate_submissions");
  if (organization.suspended) return <SuspendedOrganization title={t.responses} subject="responses" />;
  const cursor = typeof raw.cursor === "string" && UUID.test(raw.cursor) ? raw.cursor : null;
  const countries = await getCountries(lang);

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.responses}
        description={t.myResponsesIntro}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.responses }]} />}
      />
      <ResponseTabs lang={lang} slug={slug} current="responses" submissions={submissions} />
      <Suspense key={cursor ?? "first"} fallback={<LoadingSkeleton rows={4} />}>
        <MyResponseList
          lang={lang}
          slug={slug}
          organizationId={organization.id}
          cursor={cursor}
          countries={new Map(countries.map(({ code, name }) => [code, name]))}
        />
      </Suspense>
    </div>
  );
}
