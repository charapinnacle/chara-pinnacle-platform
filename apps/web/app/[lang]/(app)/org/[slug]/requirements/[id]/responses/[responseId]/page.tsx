import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { MessageButton } from "@/components/messaging/message-button";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { DecisionControls } from "@/components/responses/decision-controls";
import { ResponseDocumentList } from "@/components/responses/response-document-list";
import { ResponseStatusBadge } from "@/components/responses/response-status";
import { ResponseVersions } from "@/components/responses/response-versions";
import { ResponseView } from "@/components/responses/response-view";
import { organizationCrumb } from "@/lib/app/navigation";
import { isReleased } from "@/lib/dal/release";
import { getLanguages } from "@/lib/dal/reference";
import { getResponse, getResponseTerms, listRequirementResponses, listResponseDocuments, listResponseVersions } from "@/lib/dal/responses";
import { requireOrgRole } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { responsePageMessages } from "@/lib/i18n/messages/network/response-pages";
import { responseViewMessages } from "@/lib/i18n/messages/network/response-view";
import { rich } from "@/lib/i18n/rich";
import { submissionsOpen } from "@/lib/responses/presentation";
import {
  partnerProfileForPath,
  requirementPath,
  requirementResponsesComparePath,
  requirementResponsesPath,
  reportPath,
  requirementsPath,
} from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]/responses/[responseId]">): Promise<Metadata> {
  return { title: responsePageMessages((await params).lang).response, robots: { index: false } };
}

const withTime = (text: string, dateTime: string) => rich(text, { time: (chunk) => <time dateTime={dateTime}>{chunk}</time> });

// One response to a requirement of the employer (FR-O2 AC6, AC9; FR-N2 AC9), for every member while release 2b is on:
// the partner, the status, the proposal, the documents (each opened through a 60-second link, the opening logged) and the
// versions with what changed. Opening it marks the current version seen, so the badge Updated goes. Owners and admins
// decide it here as on the comparison while the requirement is open or paused (FR-O3). A response to another requirement
// or of another employer ends in the 404, and so does one hidden by moderation. Every member may report the response to
// Trust & Safety (FR-S1).
export default async function RequirementResponsePage({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]/responses/[responseId]">) {
  const { lang: langParam, slug, id, responseId } = await params;
  const lang = asLocale(langParam);
  const t = responsePageMessages(lang);
  const view = responseViewMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: "either" });
  if (organization.type !== "employer") notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.response} subject="workforce requirements" />;
  const parsedRequirement = requirementIdSchema.safeParse(id);
  const parsedResponse = requirementIdSchema.safeParse(responseId);
  if (!parsedRequirement.success || !parsedResponse.success) notFound();
  const response = await getResponse(organization.id, parsedResponse.data);
  if (!response || response.requirementId !== parsedRequirement.data) notFound();
  const [versions, documents, responses, messaging, termsById, languages] = await Promise.all([
    listResponseVersions(organization.id, response.id).catch(() => null),
    listResponseDocuments({ responseId: response.id }).catch(() => null),
    listRequirementResponses(organization.id, response.requirementId).catch(() => null),
    isReleased("release_messaging"),
    getResponseTerms([response.id]),
    getLanguages(lang),
  ]);
  // The comparison needs another response that is not withdrawn; when the list could not be read the link stays.
  const comparable = responses === null || responses.some((other) => other.id !== response.id && other.status !== "withdrawn");
  const partnerName = response.partnerName ?? t.partner;

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={partnerName}
        actions={
          messaging && response.status !== "withdrawn" ? (
            <MessageButton contextType="partner_response" contextId={response.id} slug={slug} recipient={partnerName} />
          ) : undefined
        }
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.requirements, href: requirementsPath(lang, slug) },
              { label: response.title, href: requirementPath(lang, slug, response.requirementId) },
              { label: t.responses, href: requirementResponsesPath(lang, slug, response.requirementId) },
              { label: partnerName },
            ]}
          />
        }
      >
        <p className="text-body text-muted-foreground">
          {response.invitationId ? view.invited : view.marketplace} ·{" "}
          {withTime(view.receivedOn(formatDate(response.createdAt, lang)), response.createdAt)}
        </p>
        {response.partnerSlug ? (
          <p>
            <TextLink href={partnerProfileForPath(lang, response.partnerSlug, slug)}>{t.partnerProfile}</TextLink>
          </p>
        ) : null}
      </PageHeader>

      <section aria-labelledby="response-status-heading" className="grid gap-3">
        <h2 id="response-status-heading" tabIndex={-1} className="text-h2">
          {t.status}
        </h2>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <ResponseStatusBadge lang={lang} status={response.status} view="employer" />
          <span className="text-small text-muted-foreground">
            {response.version > 1
              ? withTime(view.versionChanged(response.version, formatDate(response.updatedAt, lang)), response.updatedAt)
              : t.version(response.version)}
          </span>
        </p>
        <p className="max-w-[65ch] text-body leading-relaxed">{t.employerNextSteps[response.status]}</p>
        {response.status === "withdrawn" ? (
          <Notice tone="info" role="status">
            <p>
              {response.withdrawnAt
                ? withTime(view.withdrawnOn(formatDate(response.withdrawnAt, lang)), response.withdrawnAt)
                : view.withdrawn}
            </p>
            <p className="break-words whitespace-pre-line">
              {response.withdrawalReason ? view.reason(response.withdrawalReason) : view.noReason}
            </p>
          </Notice>
        ) : null}
        {response.decidedAt ? (
          <Notice tone="info" role="status">
            <p>
              {withTime(
                response.status === "shortlisted" && submissionsOpen(response.status, response.submissionsAllowed)
                  ? t.statusOnSubmissions(responseLabels(lang).employerStatus[response.status], formatDate(response.decidedAt, lang))
                  : t.statusOn(responseLabels(lang).employerStatus[response.status], formatDate(response.decidedAt, lang)),
                response.decidedAt,
              )}
            </p>
            <p className="break-words whitespace-pre-line">
              {response.decisionNote ? t.yourNote(response.decisionNote) : t.noNote}
            </p>
          </Notice>
        ) : null}
        {organization.role !== "member" && (response.requirementStatus === "open" || response.requirementStatus === "paused") ? (
          <DecisionControls
            slug={slug}
            requirementId={response.requirementId}
            responseId={response.id}
            partnerName={partnerName}
            status={response.status}
            submissionsAllowed={response.submissionsAllowed}
            focusTargetId="response-status-heading"
          />
        ) : null}
        {response.status !== "withdrawn" && comparable ? (
          <p>
            <TextLink href={requirementResponsesComparePath(lang, slug, response.requirementId)}>{t.compareWithOthers}</TextLink>
          </p>
        ) : null}
      </section>

      <ResponseView
        lang={lang}
        response={response}
        view="employer"
        terms={termsById.get(response.id)}
        languageNames={new Map(languages.map(({ code, name }) => [code, name]))}
      />

      <section aria-labelledby="response-documents-heading" className="grid gap-3">
        <h2 id="response-documents-heading" className="text-h2">
          {view.documents}
        </h2>
        {documents === null ? (
          <Notice tone="warning" role="status">
            {t.documentsNotLoaded}
          </Notice>
        ) : (
          <ResponseDocumentList slug={slug} documents={documents} />
        )}
      </section>

      <ResponseVersions lang={lang} versions={versions} />
      <p>
        <TextLink href={reportPath(lang, "partner_response", response.id)}>{t.report}</TextLink>
      </p>
    </div>
  );
}
