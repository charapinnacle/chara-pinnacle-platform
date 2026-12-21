import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { COMPLAINTS_SLUG, LegalLink, TextLink } from "@/components/forms/text-link";
import { Notice } from "@/components/forms/notice";
import { JobForm } from "@/components/jobs/job-form";
import { organizationCrumb } from "@/lib/app/navigation";
import { vacancyDecisionId } from "@/lib/dal/appeals";
import { getJob, toJobFormInput } from "@/lib/dal/hiring";
import { getCountries, getCurrencies, getIndustries, getOccupations } from "@/lib/dal/reference";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobPagesMessages } from "@/lib/i18n/messages/company/jobs-pages";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { rich } from "@/lib/i18n/rich";
import { isEditable } from "@/lib/jobs/lifecycle";
import { jobStatusText } from "@/lib/jobs/presentation";
import { appealPath, jobPath, jobsPath } from "@/lib/routes";
import { jobIdSchema } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/jobs/[id]/edit">): Promise<Metadata> {
  const { lang } = await params;
  return { title: jobPagesMessages(lang).editVacancy, robots: { index: false } };
}

// Owners and admins correct a vacancy with the form it was created with, in any status but Filled, which is final (FR-C2);
// a member is sent to the forbidden page, as on the new-vacancy page. Saving changes the text only: the status and the
// moderation state stay as they are.
export default async function EditJobPage({ params }: PageProps<"/[lang]/org/[slug]/jobs/[id]/edit">) {
  const { lang: pageLang, slug, id } = await params;
  const lang = asLocale(pageLang);
  const t = jobPagesMessages(lang);
  const { organization } = await requireOrgRole(lang, slug, "admin", { mfa: false, hideFromOutsiders: true });
  if (organization.suspended) return <SuspendedOrganization title={t.editVacancy} subject="vacancies" />;
  const parsedId = jobIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const [job, occupations, industries, countries, currencies] = await Promise.all([
    getJob(organization.id, parsedId.data),
    getOccupations(),
    getIndustries(lang),
    getCountries(lang),
    getCurrencies(lang),
  ]);
  if (!job) notFound();
  const jobHref = jobPath(lang, slug, job.id);
  const isPublic = job.status === "open" && job.moderationState === "visible";
  const editable = isEditable(job.status);
  const decisionId = editable && job.moderationState === "hidden" ? await vacancyDecisionId(job.id) : null;
  const status = jobStatusText(job.status, job.moderationState, lang);

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={t.editVacancy}
        description={
          editable ? (isPublic ? t.editDescriptionPublic(job.title, status) : t.editDescription(job.title, status)) : job.title
        }
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.vacancies, href: jobsPath(lang, slug) },
              { label: job.title, href: jobHref },
              { label: t.edit },
            ]}
          />
        }
      />
      {!editable ? (
        <Notice tone="info" role="status">
          {t.filledFinal}
        </Notice>
      ) : job.moderationState === "hidden" ? (
        <Notice tone="info" role="status">
          {decisionId === null
            ? rich(t.hiddenEdit, {
                link: (chunk) => (
                  <LegalLink lang={lang} slug={COMPLAINTS_SLUG} newTabLabel={formsMessages(lang).opensInNewTab}>
                    {chunk}
                  </LegalLink>
                ),
              })
            : rich(t.hiddenEditDecision, { link: (chunk) => <TextLink href={appealPath(lang, decisionId)}>{chunk}</TextLink> })}
        </Notice>
      ) : null}
      {editable ? (
        <JobForm
          slug={slug}
          occupations={occupations}
          industries={industries}
          countries={countries}
          currencies={currencies}
          edit={{ jobId: job.id, values: toJobFormInput(job), jobHref }}
        />
      ) : null}
      <TextLink standalone href={jobHref}>
        {editable ? t.cancelBack : t.goBack}
      </TextLink>
    </div>
  );
}
