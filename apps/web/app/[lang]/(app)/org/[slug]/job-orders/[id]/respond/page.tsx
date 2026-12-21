import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { EligibilityError } from "@/components/responses/eligibility-error";
import { RespondSection } from "@/components/responses/respond-section";
import { organizationCrumb } from "@/lib/app/navigation";
import { getJobOrder } from "@/lib/dal/job-orders";
import { isReleased } from "@/lib/dal/release";
import { getResponseEligibility } from "@/lib/dal/responses";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobOrderMessages } from "@/lib/i18n/messages/network/job-orders";
import { jobOrderPath, jobOrderRespondPath, jobOrdersPath } from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

// Like the job order page, nothing of the requirement or the employer leaves the page in its metadata (NFR-S11).
export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/job-orders/[id]/respond">): Promise<Metadata> {
  return { title: jobOrderMessages((await params).lang).respond.title, robots: { index: false } };
}

// The response form for a job order of the marketplace (FR-N2 step Respond, FR-O2), for every member of a listed
// recruitment or staffing company while release 2b is on. A job order the partner may not see ends in the neutral 404; one
// it sees but may not respond to goes back to the job order page, which says why.
export default async function RespondToJobOrderPage({ params }: PageProps<"/[lang]/org/[slug]/job-orders/[id]/respond">) {
  const { lang: langParam, slug, id } = await params;
  const lang = asLocale(langParam);
  const t = jobOrderMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title={t.respond.title} subject="job orders" />;
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const result = await getJobOrder(organization.id, parsedId.data);
  if (result.state !== "found") notFound();
  if (!result.order.eligible) redirect(jobOrderPath(lang, slug, result.order.id));
  const { order } = result;
  const eligibility = await getResponseEligibility(organization.id, order.id).catch(() => "failed" as const);
  if (eligibility === null) notFound();

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={t.respond.heading}
        description={order.title}
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.jobOrders, href: jobOrdersPath(lang, slug) },
              { label: order.title, href: jobOrderPath(lang, slug, order.id) },
              { label: t.respond.crumb },
            ]}
          />
        }
      />
      {eligibility === "failed" ? (
        <EligibilityError />
      ) : (
        <RespondSection
          lang={lang}
          slug={slug}
          organization={organization}
          requirement={{ id: order.id, workersNeeded: order.workersNeeded, countryCode: order.countryCode, salaryCurrency: order.salaryCurrency }}
          eligibility={eligibility}
          selfHref={jobOrderRespondPath(lang, slug, order.id)}
        />
      )}
    </div>
  );
}
