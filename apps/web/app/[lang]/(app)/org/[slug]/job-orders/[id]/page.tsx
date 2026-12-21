import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { JobOrderRefusalNotice } from "@/components/job-orders/job-order-refusal";
import { JobOrderView } from "@/components/job-orders/job-order-view";
import { EligibilityError } from "@/components/responses/eligibility-error";
import { EligibilityPanel } from "@/components/responses/eligibility-panel";
import { commitmentBlockFor, limitPromptFor } from "@/components/responses/respond-section";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { organizationCrumb } from "@/lib/app/navigation";
import { getJobOrder } from "@/lib/dal/job-orders";
import { getCountries, getIndustries } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { getResponseEligibility } from "@/lib/dal/responses";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobOrderMessages } from "@/lib/i18n/messages/network/job-orders";
import { employerLabel } from "@/lib/job-orders/presentation";
import { companyPagePath, jobOrderRespondPath, jobOrdersPath, reportPath } from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

// The title of the tab and every tag of the page say only "Job order": no title, employer or place leaves the page in
// its metadata (NFR-S11).
export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/job-orders/[id]">): Promise<Metadata> {
  return { title: jobOrderMessages((await params).lang).jobOrder, robots: { index: false } };
}

// One job order for a member of a recruitment or staffing company (FR-N1 AC2, AC3, AC5, AC9), while release 2b is on. A
// job order that is no longer open says so and shows none of its fields. A job order shown in full has the eligibility
// panel (FR-N2 AC1, AC4, AC12): Respond, or the condition that is missing; a failed read of it shows a toast and a retry
// instead of Respond. Every member may report the job order to Trust & Safety (FR-S1).
export default async function JobOrderPage({ params }: PageProps<"/[lang]/org/[slug]/job-orders/[id]">) {
  const { lang: langParam, slug, id } = await params;
  const lang = asLocale(langParam);
  const t = jobOrderMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title={t.jobOrder} subject="job orders" />;
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const [result, countries, industries] = await Promise.all([getJobOrder(organization.id, parsedId.data), getCountries(lang), getIndustries(lang)]);
  if (result.state === "not_found") notFound();
  const crumbs = (label: string) => (
    <Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.jobOrders, href: jobOrdersPath(lang, slug) }, { label }]} />
  );

  if (result.state !== "found") {
    return (
      <div className="grid w-full max-w-3xl gap-section">
        <PageHeader title={t.jobOrder} breadcrumb={crumbs(t.jobOrder)} />
        {result.state === "closed" ? (
          <Notice tone="info" role="status">
            <p className="font-semibold">{t.detail.noLongerOpen}</p>
            <p>{t.detail.noLongerOpenWhy}</p>
          </Notice>
        ) : result.state === "rate_limited" ? (
          <Notice tone="warning" role="alert">
            <p className="font-semibold">{t.tooManyRequests}</p>
          </Notice>
        ) : (
          <JobOrderRefusalNotice lang={lang} slug={slug} reason={result.reason} />
        )}
        <p>
          <TextLink standalone href={jobOrdersPath(lang, slug)}>
            {t.detail.seeOpen}
          </TextLink>
        </p>
      </div>
    );
  }

  const { order } = result;
  const eligibility = order.eligible ? await getResponseEligibility(organization.id, order.id).catch(() => "failed" as const) : null;
  const limitPrompt = eligibility && eligibility !== "failed" ? await limitPromptFor(organization, eligibility, lang) : null;
  const commitment = eligibility && eligibility !== "failed" ? await commitmentBlockFor(organization.id, eligibility) : null;
  const names = {
    countries: new Map(countries.map(({ code, name }) => [code, name])),
    industries: new Map(industries.map(({ code, name }) => [code, name])),
  };
  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader title={order.title} breadcrumb={crumbs(order.title)}>
        {order.eligible ? (
          <p className="text-body text-muted-foreground">
            {order.employerCompanySlug && order.employerName ? (
              <TextLink href={companyPagePath(lang, order.employerCompanySlug)}>{order.employerName}</TextLink>
            ) : (
              employerLabel(order.employerName, lang)
            )}
          </p>
        ) : order.employerName ? (
          <p className="text-body text-muted-foreground">{order.employerName}</p>
        ) : null}
      </PageHeader>
      {eligibility === "failed" ? (
        <EligibilityError />
      ) : eligibility ? (
        <EligibilityPanel
          lang={lang}
          slug={slug}
          organization={{ id: organization.id, type: organization.type, canManage: organization.role !== "member", owner: organization.role === "owner" }}
          eligibility={eligibility}
          countryName={(code) => names.countries.get(code) ?? code}
          destinationName={names.countries.get(order.countryCode) ?? order.countryCode}
          respondHref={jobOrderRespondPath(lang, slug, order.id)}
          limitPrompt={limitPrompt}
          commitment={commitment}
        />
      ) : null}
      <JobOrderView order={order} names={names} context={{ lang, slug, canManage: organization.role !== "member" }} />
      <p>
        <TextLink href={reportPath(lang, "requirement", order.id)}>{t.detail.report}</TextLink>
      </p>
    </div>
  );
}
