import type { Metadata } from "next";
import { ClipboardList, Plus } from "lucide-react";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/layout/card";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { RequirementUsage } from "@/components/requirements/requirement-usage";
import { organizationCrumb } from "@/lib/app/navigation";
import { countryName } from "@/lib/corridors/presentation";
import { isReleased } from "@/lib/dal/release";
import { listRequirements } from "@/lib/dal/requirements";
import { getUsagePrompts } from "@/lib/dal/usage";
import { requireOrgRole } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import { requirementPageTexts } from "@/lib/i18n/messages/network/requirement-pages";
import { rich } from "@/lib/i18n/rich";
import { isRequirementEditable, requirementStatusTones, workersText } from "@/lib/requirements/presentation";
import { ACTIVE_REQUIREMENTS } from "@/lib/requirements/limits";
import { billingPath, requirementPath, requirementsPath } from "@/lib/routes";
import { parseJobCursor } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/requirements">): Promise<Metadata> {
  return { title: requirementPageTexts(asLocale((await params).lang)).requirements, robots: { index: false } };
}

// The workforce requirements of an employer (FR-M1), newest first; members read them, owners and admins at aal2 create
// and edit. A recruitment or staffing company gets the same answer as an outsider. Nothing is shown while release 2b is
// off.
export default async function RequirementsPage({ params, searchParams }: PageProps<"/[lang]/org/[slug]/requirements">) {
  const [{ lang: pageLang, slug }, { after }] = await Promise.all([params, searchParams]);
  const lang = asLocale(pageLang);
  const t = requirementPageTexts(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: "either" });
  if (organization.type !== "employer") notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.requirements} subject="workforce requirements" />;

  const cursor = parseJobCursor(after);
  const [{ requirements, nextCursor }, prompts] = await Promise.all([
    listRequirements(organization.id, cursor),
    // The usage is a hint: a failed read leaves the list without it.
    getUsagePrompts(organization.id, "employer", [ACTIVE_REQUIREMENTS], asLocale(lang)).catch(() => null),
  ]);
  const canCreate = organization.role !== "member";
  const newRequirement = canCreate ? (
    <LinkButton href={`${requirementsPath(lang, slug)}/new`} size="default" className="gap-2">
      <Plus aria-hidden className="size-4" />
      {t.postRequirement}
    </LinkButton>
  ) : null;

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.requirements}
        description={t.listDescription(organization.displayName)}
        actions={requirements.length > 0 ? newRequirement : null}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.requirements }]} />}
      />

      <RequirementUsage
        lang={lang}
        organizationId={organization.id}
        prompt={prompts?.[ACTIVE_REQUIREMENTS] ?? null}
        billingHref={billingPath(lang, slug)}
        canUpgrade={canCreate}
      />

      {requirements.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={t.emptyTitle}
          description={canCreate ? t.emptyCreate : t.emptyMember}
        >
          {newRequirement}
        </EmptyState>
      ) : (
        <ul className="grid gap-3">
          {requirements.map((requirement) => (
            <Card as="li" key={requirement.id} className="gap-1">
              <TextLink href={requirementPath(lang, slug, requirement.id)} className="break-words">
                {requirement.title}
              </TextLink>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted-foreground">
                <StatusBadge status={requirementStatusTones[requirement.status]}>{requirementLabels(lang).status[requirement.status]}</StatusBadge>
                <span>
                  {workersText(requirement.workersNeeded, lang)} · {requirement.cityRegion},{" "}
                  {countryName(requirement.countryCode, requirement.country, lang)} · {t.created(formatDate(requirement.createdAt, lang))}
                </span>
                {canCreate && isRequirementEditable(requirement.status) ? (
                  <TextLink href={`${requirementPath(lang, slug, requirement.id)}/edit`}>
                    {rich(t.editTitle(requirement.title), { sr: (chunk) => <span className="sr-only">{chunk}</span> })}
                  </TextLink>
                ) : null}
              </p>
            </Card>
          ))}
        </ul>
      )}

      {nextCursor ? (
        <TextLink standalone href={requirementsPath(lang, slug, nextCursor)}>
          {t.showMore}
        </TextLink>
      ) : null}
      {cursor ? (
        <TextLink standalone href={requirementsPath(lang, slug)}>
          {t.backToNewest}
        </TextLink>
      ) : null}
    </div>
  );
}
