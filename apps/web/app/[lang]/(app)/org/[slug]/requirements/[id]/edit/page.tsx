import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { RequirementForm } from "@/components/requirements/requirement-form";
import { organizationCrumb } from "@/lib/app/navigation";
import { getAgencyWorkRules, getCountries, getCurrencies, getIndustries, getOccupations } from "@/lib/dal/reference";
import { getItemModeration } from "@/lib/dal/item-moderation";
import { isReleased } from "@/lib/dal/release";
import { getMultiCountryPlan, getRequirement, toRequirementFormInput } from "@/lib/dal/requirements";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { requirementPageTexts } from "@/lib/i18n/messages/network/requirement-pages";
import { isRequirementEditable } from "@/lib/requirements/presentation";
import { requirementRefusalMessages } from "@/lib/requirements/refusal";
import { billingPath, requirementPath, requirementsPath } from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]/edit">): Promise<Metadata> {
  return { title: requirementPageTexts(asLocale((await params).lang)).editRequirement, robots: { index: false } };
}

// Owners and admins at aal2 correct a requirement with the form it was created with, in any status but Closed and
// Filled, which are final; saving keeps the status.
export default async function EditRequirementPage({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]/edit">) {
  const { lang: pageLang, slug, id } = await params;
  const lang = asLocale(pageLang);
  const t = requirementPageTexts(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { user, organization } = await requireOrgRole(lang, slug, "admin", { hideFromOutsiders: true, partner: "either" });
  if (organization.type !== "employer") notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.editRequirement} subject="workforce requirements" />;
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const [requirement, occupations, industries, countries, currencies, agencyWorkRules, multiCountry] = await Promise.all([
    getRequirement(organization.id, parsedId.data),
    getOccupations(),
    getIndustries(lang),
    getCountries(lang),
    getCurrencies(lang),
    getAgencyWorkRules(),
    getMultiCountryPlan(organization.id),
  ]);
  if (!requirement) notFound();
  const requirementHref = requirementPath(lang, slug, requirement.id);
  const hidden = (await getItemModeration(organization.id, "requirement", requirement.id))?.state === "hidden";
  const editable = isRequirementEditable(requirement.status) && !hidden;

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={t.editRequirement}
        description={
          !editable
            ? requirement.title
            : requirement.status === "draft"
              ? t.editDescription(requirement.title)
              : t.editDescriptionNotify(requirement.title)
        }
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.requirements, href: requirementsPath(lang, slug) },
              { label: requirement.title, href: requirementHref },
              { label: t.editCrumb },
            ]}
          />
        }
      />
      {editable ? (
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
          edit={{ requirementId: requirement.id, values: toRequirementFormInput(requirement), expectedUpdatedAt: requirement.updatedAt, status: requirement.status }}
        />
      ) : (
        <Notice tone="info" role="status">
          {hidden ? (
            <>
              {t.hiddenNotice} <TextLink href={requirementHref}>{t.seeReasons}</TextLink>
            </>
          ) : (
            requirementRefusalMessages(lang).final
          )}
        </Notice>
      )}
      <TextLink standalone href={requirementHref}>
        {editable ? t.cancelBack : t.goBack}
      </TextLink>
    </div>
  );
}
