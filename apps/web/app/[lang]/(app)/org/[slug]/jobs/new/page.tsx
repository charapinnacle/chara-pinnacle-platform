import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { JobForm } from "@/components/jobs/job-form";
import { getCountries, getCurrencies, getIndustries, getOccupations } from "@/lib/dal/reference";
import { organizationCrumb } from "@/lib/app/navigation";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { jobPagesMessages } from "@/lib/i18n/messages/company/jobs-pages";
import { jobsPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/jobs/new">): Promise<Metadata> {
  const { lang } = await params;
  return { title: jobPagesMessages(lang).newVacancy, robots: { index: false } };
}

export default async function NewJobPage({ params }: PageProps<"/[lang]/org/[slug]/jobs/new">) {
  const { lang: pageLang, slug } = await params;
  const lang = asLocale(pageLang);
  const t = jobPagesMessages(lang);
  const { organization } = await requireOrgRole(lang, slug, "admin", { mfa: false, hideFromOutsiders: true });
  if (organization.suspended) return <SuspendedOrganization title={t.newVacancy} subject="vacancies" />;
  const [occupations, industries, countries, currencies] = await Promise.all([
    getOccupations(),
    getIndustries(lang),
    getCountries(lang),
    getCurrencies(lang),
  ]);

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={t.newVacancy}
        description={t.newDescription(organization.displayName)}
        breadcrumb={
          <Breadcrumbs
            items={[organizationCrumb(lang, organization), { label: t.vacancies, href: jobsPath(lang, slug) }, { label: t.newVacancy }]}
          />
        }
      />
      <JobForm slug={slug} occupations={occupations} industries={industries} countries={countries} currencies={currencies} />
    </div>
  );
}
