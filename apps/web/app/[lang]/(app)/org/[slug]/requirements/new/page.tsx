import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { RequirementForm } from "@/components/requirements/requirement-form";
import { organizationCrumb } from "@/lib/app/navigation";
import { getAgencyWorkRules, getCountries, getCurrencies, getIndustries, getOccupations } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { getMultiCountryPlan } from "@/lib/dal/requirements";
import { asLocale } from "@/lib/i18n/locale";
import { requirementPageTexts } from "@/lib/i18n/messages/network/requirement-pages";
import { billingPath, requirementsPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/requirements/new">): Promise<Metadata> {
  return { title: requirementPageTexts(asLocale((await params).lang)).postRequirement, robots: { index: false } };
}

// Owners and admins at aal2 of an employer post a requirement (FR-M1 AC1); a member is sent to the forbidden page, a
// partner or an outsider gets not found. Not served while release 2b is off.
export default async function NewRequirementPage({ params }: PageProps<"/[lang]/org/[slug]/requirements/new">) {
  const { lang: pageLang, slug } = await params;
  const lang = asLocale(pageLang);
  const t = requirementPageTexts(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { user, organization } = await requireOrgRole(lang, slug, "admin", { hideFromOutsiders: true, partner: "either" });
  if (organization.type !== "employer") notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.postRequirement} subject="workforce requirements" />;
  const [occupations, industries, countries, currencies, agencyWorkRules, multiCountry] = await Promise.all([
    getOccupations(),
    getIndustries(lang),
    getCountries(lang),
    getCurrencies(lang),
    getAgencyWorkRules(),
    getMultiCountryPlan(organization.id),
  ]);

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={t.postRequirement}
        description={t.newDescription(organization.displayName)}
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.requirements, href: requirementsPath(lang, slug) },
              { label: t.postRequirement },
            ]}
          />
        }
      />
      <RequirementForm
        slug={slug}
        userId={user.id}
        occupations={occupations}
        industries={industries}
        countries={countries}
        currencies={currencies}
        multiCountry={multiCountry}
        billingHref={billingPath(lang, slug)}
        agencyWorkRules={agencyWorkRules}
      />
    </div>
  );
}
