import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { PartnerSubmissionList } from "@/components/submissions/partner-submission-list";
import { organizationCrumb } from "@/lib/app/navigation";
import { getRequirement } from "@/lib/dal/requirements";
import { requireOrgRole } from "@/lib/dal/session";
import { getSubmissionTarget, submissionsReleased } from "@/lib/dal/submissions";
import { asLocale } from "@/lib/i18n/locale";
import { submissionPartnerMessages } from "@/lib/i18n/messages/network/submission-partner";
import { employerLabel } from "@/lib/job-orders/presentation";
import { newSubmissionPath, partnerSubmissionsPath, responsePath, submissionPipelinePath } from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

// The tab names no requirement or employer (NFR-S11).
export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]/submissions">): Promise<Metadata> {
  return { title: submissionPartnerMessages(asLocale((await params).lang)).candidates, robots: { index: false } };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

// The candidates of one requirement, the page the submission notices link to (FR-O4 AC12, step Deliver; NFR-U4), while
// candidate submissions are released. For the partner (any member): its own requests with their status and, while the
// employer has opened submissions to it, Submit a candidate. The employer (any member; owners and admins at aal2 as on
// the applicant pages) is sent to the pipeline of the requirement on the applicants page (FR-O5). A partner without a
// response to the requirement, another employer's requirement and an unknown id end in the same 404.
export default async function RequirementSubmissionsPage({
  params,
  searchParams,
}: PageProps<"/[lang]/org/[slug]/requirements/[id]/submissions">) {
  const [{ lang: path, slug, id }, raw] = await Promise.all([params, searchParams]);
  const lang = asLocale(path);
  const t = submissionPartnerMessages(lang);
  if (!(await submissionsReleased())) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: "either" });
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();

  if (organization.type === "employer") {
    await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: "either" });
    if (organization.suspended) return <SuspendedOrganization title={t.candidates} subject="workforce requirements" />;
    const requirement = await getRequirement(organization.id, parsedId.data);
    if (!requirement) notFound();
    redirect(submissionPipelinePath(lang, slug, { requirement: requirement.id }));
  }

  if (organization.suspended) return <SuspendedOrganization title={t.candidates} subject="candidate submissions" />;
  const target = await getSubmissionTarget(organization.id, parsedId.data);
  if (!target) notFound();
  const cursor = typeof raw.cursor === "string" && UUID.test(raw.cursor) ? raw.cursor : null;

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.candidates}
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.title, href: partnerSubmissionsPath(lang, slug) },
              { label: target.title },
            ]}
          />
        }
      >
        <p className="text-body break-words">
          {target.title} · {employerLabel(target.employerName, lang)}
        </p>
        {target.open ? (
          <div className="flex flex-wrap gap-3">
            <LinkButton href={newSubmissionPath(lang, slug, target.requirementId)} size="default">
              {t.submitCandidate}
            </LinkButton>
          </div>
        ) : (
          <Notice tone="info" role="status">
            {t.cannotSubmitMore} <TextLink href={responsePath(lang, slug, target.responseId)}>{t.seeResponse}</TextLink>
          </Notice>
        )}
      </PageHeader>
      <Suspense key={cursor ?? "first"} fallback={<LoadingSkeleton rows={4} />}>
        <PartnerSubmissionList
          lang={lang}
          slug={slug}
          organizationId={organization.id}
          requirementId={target.requirementId}
          cursor={cursor}
          canSubmit={target.open}
        />
      </Suspense>
    </div>
  );
}
