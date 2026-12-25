import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { Notice } from "@/components/forms/notice";
import { PreviewActions } from "@/components/jobs/vacancy-actions";
import { VacancyView } from "@/components/jobs/vacancy-view";
import { organizationCrumb } from "@/lib/app/navigation";
import { getEmployer, getJob } from "@/lib/dal/hiring";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobPagesMessages } from "@/lib/i18n/messages/company/jobs-pages";
import { jobPath, jobsPath } from "@/lib/routes";
import { jobIdSchema } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/jobs/[id]/preview">): Promise<Metadata> {
  const { lang } = await params;
  return { title: jobPagesMessages(lang).preview, robots: { index: false, follow: false } };
}

export default async function JobPreviewPage({ params }: PageProps<"/[lang]/org/[slug]/jobs/[id]/preview">) {
  const { lang: pageLang, slug, id } = await params;
  const lang = asLocale(pageLang);
  const t = jobPagesMessages(lang);
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true });
  if (organization.suspended) return <SuspendedOrganization title={t.preview} subject="vacancies" />;
  const parsedId = jobIdSchema.safeParse(id);
  const [job, employer] = await Promise.all([
    parsedId.success ? getJob(organization.id, parsedId.data) : null,
    getEmployer(organization.id),
  ]);
  if (!job) notFound();

  return (
    <div className="grid w-full max-w-3xl gap-page">
      <Breadcrumbs
        items={[
          organizationCrumb(lang, organization),
          { label: t.vacancies, href: jobsPath(lang, slug) },
          { label: job.title, href: jobPath(lang, slug, job.id) },
          { label: t.preview },
        ]}
      />
      <Notice tone="info" role="status">
        {t.previewNotPublic}
      </Notice>
      <VacancyView job={job} employer={employer} actions={<PreviewActions lang={lang} />} lang={lang} />
    </div>
  );
}
