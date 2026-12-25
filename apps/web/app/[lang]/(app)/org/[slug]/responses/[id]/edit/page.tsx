import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { CommitmentGate } from "@/components/organization/commitment-gate";
import { ResponseForm } from "@/components/responses/response-form";
import { organizationCrumb } from "@/lib/app/navigation";
import { getCommitmentBlock } from "@/lib/dal/commitment";
import { getCurrencies, getLanguages } from "@/lib/dal/reference";
import { getItemModeration } from "@/lib/dal/item-moderation";
import { isReleased } from "@/lib/dal/release";
import { getResponse, getResponseDocumentsMax, getResponseTerms, listResponseDocuments } from "@/lib/dal/responses";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { responsePageMessages } from "@/lib/i18n/messages/network/response-pages";
import { getPartnerKind } from "@/lib/dal/workforce-offer";
import { feeInclusions, isLive, type FeeInclusion } from "@/lib/responses/presentation";
import { billingPath, responsePath, responsesPath } from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/responses/[id]/edit">): Promise<Metadata> {
  return { title: responsePageMessages((await params).lang).changeResponse, robots: { index: false } };
}

const BLOCKED_REASON_ID = "edit-blocked-reason";

// The edit of a live response (FR-O2 step Edit, AC8), from the version the page was loaded with: a save after someone
// else's change is refused as stale and asks to reload. A response the employer decided on, a withdrawn one, or one of a
// closed or filled requirement goes back to its read view. While the employer-pays commitment is not accepted in its
// current version, Save changes is disabled with the reason and who acts (V52).
export default async function EditResponsePage({ params }: PageProps<"/[lang]/org/[slug]/responses/[id]/edit">) {
  const { lang: langParam, slug, id } = await params;
  const lang = asLocale(langParam);
  const t = responsePageMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title={t.changeResponse} subject="responses" />;
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const response = await getResponse(organization.id, parsedId.data);
  if (!response) notFound();
  const hidden = (await getItemModeration(organization.id, "partner_response", response.id))?.state === "hidden";
  if (hidden || !isLive(response.status) || response.requirementStatus === "closed" || response.requirementStatus === "filled") {
    redirect(responsePath(lang, slug, response.id));
  }
  const [currencies, languages, termsById, documents, documentsMax, commitment, kind] = await Promise.all([
    getCurrencies(lang),
    getLanguages(lang),
    getResponseTerms([response.id]),
    listResponseDocuments({ organizationId: organization.id, requirementId: response.requirementId }),
    getResponseDocumentsMax(),
    getCommitmentBlock(organization.id),
    getPartnerKind(organization),
  ]);

  const terms = termsById.get(response.id);

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={t.editTitle}
        description={response.title}
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.responses, href: responsesPath(lang, slug) },
              { label: response.title, href: responsePath(lang, slug, response.id) },
              { label: t.change },
            ]}
          />
        }
      />
      <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">{t.editIntro}</p>
      {commitment ? (
        <CommitmentGate slug={slug} owner={organization.role === "owner"} commitment={commitment} reasonId={BLOCKED_REASON_ID} lang={lang} />
      ) : null}
      <ResponseForm
        lang={lang}
        slug={slug}
        requirementId={response.requirementId}
        edit={{
          responseId: response.id,
          version: response.version,
          kept: { capacity: response.capacity, availableFrom: response.availableFrom },
          values: {
            capacity: String(response.capacity),
            availableFrom: response.availableFrom,
            timelineNote: response.timelineNote ?? "",
            experienceNote: response.experienceNote,
            feeModel: response.feeModel,
            feeAmount: response.feeAmount === null ? "" : String(response.feeAmount),
            feeCurrency: response.feeCurrency ?? "",
            notes: response.notes ?? "",
            languageCode: terms?.languageCode ?? "",
            languageLevel: terms?.languageLevel ?? "",
            minExperienceYears: terms?.minExperienceYears === null || terms === undefined ? "" : String(terms.minExperienceYears),
            certificates: terms?.certificates ?? "",
            feeIncludes: (terms?.feeIncludes ?? []).filter((item): item is FeeInclusion => (feeInclusions as readonly string[]).includes(item)),
            guaranteeDays: terms?.guaranteeDays === null || terms === undefined ? "" : String(terms.guaranteeDays),
            leadTimeWeeks: terms?.leadTimeWeeks === null || terms === undefined ? "" : String(terms.leadTimeWeeks),
            assignmentWeeks: terms?.assignmentWeeks === null || terms === undefined ? "" : String(terms.assignmentWeeks),
          },
        }}
        workersNeeded={response.workersNeeded}
        maxCapacity={response.maxCapacity}
        currencies={currencies}
        languages={languages}
        documents={documents}
        documentsMax={documentsMax}
        organization={{ id: organization.id, type: organization.type, canManage: organization.role !== "member" }}
        kind={kind}
        billingHref={billingPath(lang, slug)}
        blockedBy={commitment ? BLOCKED_REASON_ID : undefined}
      />
    </div>
  );
}
