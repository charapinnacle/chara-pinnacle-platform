import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { RequirementCharaMatch } from "@/components/requirements/requirement-chara-match";
import { RequirementFindWorkers } from "@/components/requirements/requirement-find-workers";
import { RequirementInvitations } from "@/components/requirements/requirement-invitations";
import { RequirementHistory } from "@/components/requirements/requirement-history";
import { RequirementPartners } from "@/components/requirements/requirement-partners";
import { RequirementStatusActions } from "@/components/requirements/requirement-status-actions";
import { RequirementStatusNotice } from "@/components/requirements/requirement-status-notice";
import { RequirementVacancies } from "@/components/requirements/requirement-vacancies";
import { RequirementView } from "@/components/requirements/requirement-view";
import { CapacityToleranceForm } from "@/components/responses/capacity-tolerance-form";
import { RequirementSubmissions } from "@/components/submissions/requirement-submissions";
import { RequirementResponses } from "@/components/responses/requirement-responses";
import { ItemModerationNotice } from "@/components/organization/item-moderation-notice";
import { organizationCrumb } from "@/lib/app/navigation";
import { listMyAppeals } from "@/lib/dal/appeals";
import { getInvitationUsage } from "@/lib/dal/invitations";
import { getItemModeration } from "@/lib/dal/item-moderation";
import { getCountries, getIndustries } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { getRequirement, getRequirementDurations, listRequirementVacancies, listRequirementVersions } from "@/lib/dal/requirements";
import { getCapacityTolerance, listRequirementResponses } from "@/lib/dal/responses";
import { requireOrgRole } from "@/lib/dal/session";
import { listRequirementSubmissions, submissionsReleased } from "@/lib/dal/submissions";
import { asLocale } from "@/lib/i18n/locale";
import { requirementPageTexts } from "@/lib/i18n/messages/network/requirement-pages";
import { isRequirementEditable } from "@/lib/requirements/presentation";
import { canSuggestPartners } from "@/lib/requirements/suggestions";
import { canCreateVacancies } from "@/lib/requirements/vacancies";
import { billingPath, requirementPath, requirementsPath } from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]">): Promise<Metadata> {
  return { title: requirementPageTexts(asLocale((await params).lang)).requirement, robots: { index: false } };
}

// One requirement as its organisation reads it, with its status, the date that matters next and, for an owner or admin,
// the status actions (FR-M1 AC1, FR-M2 AC12, NFR-U4), and the vacancies for direct applications copied from it (FR-M1
// AC10), the way to the suggested partners when it needs partners (FR-M3, V36) and, once published, to its invitations
// (FR-O1, V42) and the partners' responses (FR-O2, V46), the change history of a published requirement (FR-M2 step Edit,
// V43), and for an owner or admin the capacity tolerance partners' offers must keep within (FR-O2 AC4), and while
// submissions are released the candidates partners submitted (FR-O5 AC1), and while Find Workers is released the way to
// it with the requirement's occupation and destination (FR-Q2 AC10), and while CHARA Match is released Find matches with
// what the requirement asks for (section 9.3). A failed read of the responses or the submissions leaves their count out,
// and of the tolerance its form. A requirement hidden by moderation shows the badge,
// the statement of reasons and the appeal (FR-S1 AC12), and no action of the employer on it.
export default async function RequirementPage({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]">) {
  const { lang: pageLang, slug, id } = await params;
  const lang = asLocale(pageLang);
  const t = requirementPageTexts(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: "either" });
  if (organization.type !== "employer") notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.requirement} subject="workforce requirements" />;
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const [requirement, durations, vacancies, directories, usage, versions, countries, industries, responses, tolerance, submissions, moderation, findWorkers, charaMatch] = await Promise.all([
    getRequirement(organization.id, parsedId.data),
    getRequirementDurations(),
    listRequirementVacancies(organization.id, parsedId.data).catch(() => null),
    isReleased("release_partner_directories"),
    getInvitationUsage(organization.id, parsedId.data).catch(() => null),
    listRequirementVersions(organization.id, parsedId.data).catch(() => null),
    getCountries(lang),
    getIndustries(lang),
    listRequirementResponses(organization.id, parsedId.data).catch(() => null),
    getCapacityTolerance(organization.id, parsedId.data).catch(() => null),
    submissionsReleased().then((released) =>
      released ? listRequirementSubmissions(organization.id, parsedId.data).catch(() => null) : undefined,
    ),
    getItemModeration(organization.id, "requirement", parsedId.data),
    isReleased("release_find_workers"),
    isReleased("release_chara_match"),
  ]);
  if (!requirement) notFound();
  const appeal = moderation?.decision ? await listMyAppeals(moderation.decision.id).catch(() => null) : null;
  const names = {
    countries: new Map(countries.map(({ code, name }) => [code, name])),
    industries: new Map(industries.map(({ code, name }) => [code, name])),
  };
  // A requirement hidden by moderation is out of the employer's hands until a decision restores it (V57).
  const manager = organization.role !== "member" && moderation?.state !== "hidden";
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={requirement.title}
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.requirements, href: requirementsPath(lang, slug) },
              { label: requirement.title },
            ]}
          />
        }
      />
      <ItemModerationNotice lang={lang} kind="requirement" effect={t.moderationEffect} moderation={moderation} appeal={appeal} />
      <RequirementStatusNotice lang={lang} requirement={requirement} today={today} reminderDays={durations.reminderDays} />
      {manager ? (
        <RequirementStatusActions
          organizationId={organization.id}
          slug={slug}
          billingHref={billingPath(lang, slug)}
          target={{ id: requirement.id, expectedUpdatedAt: requirement.updatedAt }}
          status={requirement.status}
          startDate={requirement.startDate}
          today={today}
          openDays={durations.openDays}
          extensionDays={durations.extensionDays}
        />
      ) : null}
      {directories && canSuggestPartners(requirement.status, requirement.partnerNeed) ? (
        <RequirementPartners lang={lang} slug={slug} requirement={requirement} />
      ) : null}
      {findWorkers && requirement.status !== "closed" && requirement.status !== "filled" ? (
        <RequirementFindWorkers lang={lang} slug={slug} requirement={requirement} />
      ) : null}
      {charaMatch && directories && requirement.status !== "closed" && requirement.status !== "filled" ? (
        <RequirementCharaMatch lang={lang} slug={slug} requirement={requirement} today={today} />
      ) : null}
      {requirement.status !== "draft" ? (
        <RequirementInvitations lang={lang} slug={slug} requirementId={requirement.id} usage={usage} />
      ) : null}
      {requirement.status !== "draft" ? (
        <RequirementResponses
          lang={lang}
          slug={slug}
          requirementId={requirement.id}
          count={responses?.length ?? null}
          updated={responses?.filter((response) => response.updatedUnseen).length ?? 0}
          selected={responses?.filter((response) => response.status === "selected").map((response) => response.partnerName) ?? []}
          comparable={responses?.some((response) => response.status !== "withdrawn") ?? false}
        />
      ) : null}
      {requirement.status !== "draft" && submissions !== undefined ? (
        <RequirementSubmissions
          lang={lang}
          slug={slug}
          requirementId={requirement.id}
          partners={submissions?.filter((submission) => submission.status !== "withdrawn").map((submission) => submission.partnerName) ?? null}
        />
      ) : null}
      {manager && isRequirementEditable(requirement.status) && tolerance !== null ? (
        <CapacityToleranceForm slug={slug} requirementId={requirement.id} percent={tolerance} workersNeeded={requirement.workersNeeded} />
      ) : null}
      <RequirementVacancies
        lang={lang}
        slug={slug}
        target={{ id: requirement.id, expectedUpdatedAt: requirement.updatedAt }}
        vacancies={vacancies}
        occupations={requirement.occupations.length}
        canCreate={manager && canCreateVacancies(requirement.status)}
        anonymous={requirement.visibility === "job_order_marketplace" && !requirement.showIdentity}
      />
      <RequirementView lang={lang} requirement={requirement} />
      {requirement.status !== "draft" ? (
        <RequirementHistory
          lang={lang}
          id="changes"
          title={t.changeHistory}
          intro={t.historyIntro}
          empty={t.historyEmpty}
          versions={versions}
          names={names}
        />
      ) : null}
      {manager && isRequirementEditable(requirement.status) ? (
        <div className="flex flex-wrap gap-3">
          <LinkButton href={`${requirementPath(lang, slug, requirement.id)}/edit`} variant="secondary" size="default">
            {t.editRequirement}
          </LinkButton>
        </div>
      ) : null}
    </div>
  );
}
