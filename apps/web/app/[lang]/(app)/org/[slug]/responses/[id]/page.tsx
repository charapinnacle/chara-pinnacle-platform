import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { LinkButton } from "@/components/layout/link-button";
import { PageHeader } from "@/components/layout/page-header";
import { MessageButton } from "@/components/messaging/message-button";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { RequirementHistory } from "@/components/requirements/requirement-history";
import { ResponseDocumentList } from "@/components/responses/response-document-list";
import { ResponseStatusBadge } from "@/components/responses/response-status";
import { ResponseVersions } from "@/components/responses/response-versions";
import { ResponseView } from "@/components/responses/response-view";
import { WithdrawResponse } from "@/components/responses/withdraw-response";
import { ItemModerationNotice } from "@/components/organization/item-moderation-notice";
import { organizationCrumb } from "@/lib/app/navigation";
import { listMyAppeals } from "@/lib/dal/appeals";
import { getItemModeration } from "@/lib/dal/item-moderation";
import { getCountries, getIndustries, getLanguages } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { getResponse, getResponseTerms, listResponseChanges, listResponseDocuments, listResponseVersions } from "@/lib/dal/responses";
import { requireOrgRole } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { responsePageMessages } from "@/lib/i18n/messages/network/response-pages";
import { responseViewMessages } from "@/lib/i18n/messages/network/response-view";
import { rich } from "@/lib/i18n/rich";
import { employerLabel } from "@/lib/job-orders/presentation";
import { isLive, submissionsOpen } from "@/lib/responses/presentation";
import {
  invitationPath,
  jobOrderPath,
  newSubmissionPath,
  requirementSubmissionsPath,
  responseEditPath,
  responsesPath,
} from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

// The tab names no requirement or employer (NFR-S11).
export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/responses/[id]">): Promise<Metadata> {
  return { title: responsePageMessages((await params).lang).response, robots: { index: false } };
}

const withTime = (text: string, dateTime: string) => rich(text, { time: (chunk) => <time dateTime={dateTime}>{chunk}</time> });

// One response of the partner in read view (FR-O2 AC1, AC8, AC10; FR-N2 AC8, AC10; NFR-U4), for every member while
// release 2b is on: the status with the next step, the proposal with the statement that the platform is not a party,
// the documents, the history of versions and the employer's changes to the requirement since the response; Change and
// Withdraw while the employer has not decided; the employer's decision with its note and whether the company may submit
// candidates (FR-O3 step Inform, AC5, AC7, AC8). The requirement is named as the partner knows it (NFR-S11): a shortlist or
// selection names the employer. Another company's response and an unknown id end in the same 404. A response hidden by
// moderation shows the badge, the statement of reasons and the appeal (FR-S1 AC12).
export default async function ResponsePage({ params }: PageProps<"/[lang]/org/[slug]/responses/[id]">) {
  const { lang: langParam, slug, id } = await params;
  const lang = asLocale(langParam);
  const t = responsePageMessages(lang);
  const view = responseViewMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: true });
  if (organization.suspended) return <SuspendedOrganization title={t.response} subject="responses" />;
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const response = await getResponse(organization.id, parsedId.data);
  if (!response) notFound();
  const [versions, documents, changes, countries, industries, submissions, moderation, messaging, termsById, languages] = await Promise.all([
    listResponseVersions(organization.id, response.id).catch(() => null),
    listResponseDocuments({ responseId: response.id }).catch(() => null),
    listResponseChanges(organization.id, response.id).catch(() => null),
    getCountries(lang),
    getIndustries(lang),
    isReleased("release_candidate_submissions"),
    getItemModeration(organization.id, "partner_response", response.id),
    isReleased("release_messaging"),
    getResponseTerms([response.id]),
    getLanguages(lang),
  ]);
  const appeal = moderation?.decision ? await listMyAppeals(moderation.decision.id).catch(() => null) : null;
  // A response hidden by moderation is neither changed nor withdrawn until a decision restores it (V57).
  const hidden = moderation?.state === "hidden";
  const names = {
    countries: new Map(countries.map(({ code, name }) => [code, name])),
    industries: new Map(industries.map(({ code, name }) => [code, name])),
  };
  const changeable = isLive(response.status) && response.requirementStatus !== "closed" && response.requirementStatus !== "filled" && !hidden;
  const requirementHref = response.invitationId ? invitationPath(lang, slug, response.invitationId) : jobOrderPath(lang, slug, response.requirementId);

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={response.title}
        actions={
          messaging && response.status !== "withdrawn" ? (
            <MessageButton contextType="partner_response" contextId={response.id} slug={slug} recipient={employerLabel(response.employerName, lang)} />
          ) : undefined
        }
        breadcrumb={
          <Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.responses, href: responsesPath(lang, slug) }, { label: response.title }]} />
        }
      >
        <p className="text-body text-muted-foreground">
          {employerLabel(response.employerName, lang)} · {withTime(view.sentOn(formatDate(response.createdAt, lang)), response.createdAt)}
        </p>
      </PageHeader>

      <ItemModerationNotice lang={lang} kind="response" effect={t.hiddenEffect} moderation={moderation} appeal={appeal} />

      <section aria-labelledby="response-status-heading" className="grid gap-3">
        <h2 id="response-status-heading" className="text-h2">
          {t.status}
        </h2>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <ResponseStatusBadge lang={lang} status={response.status} view="partner" />
          <span className="text-small text-muted-foreground">{t.version(response.version)}</span>
        </p>
        <p className="max-w-[65ch] text-body leading-relaxed">{t.partnerNextSteps[response.status]}</p>
        {response.status === "withdrawn" && response.withdrawnAt ? (
          <p className="text-body text-muted-foreground">
            {withTime(
              response.withdrawalReason
                ? t.withdrawnWithReason(formatDate(response.withdrawnAt, lang), response.withdrawalReason)
                : view.withdrawnOn(formatDate(response.withdrawnAt, lang)),
              response.withdrawnAt,
            )}
          </p>
        ) : null}
        {response.decidedAt ? (
          <Notice tone="info" role="status">
            <p>
              {withTime(
                submissionsOpen(response.status, response.submissionsAllowed)
                  ? t.decidedOnSubmissions(formatDate(response.decidedAt, lang))
                  : t.decidedOn(formatDate(response.decidedAt, lang)),
                response.decidedAt,
              )}
            </p>
            {response.decisionNote ? <p className="break-words whitespace-pre-line">{t.noteFromEmployer(response.decisionNote)}</p> : null}
          </Notice>
        ) : null}
        {submissions && submissionsOpen(response.status, response.submissionsAllowed) ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {response.requirementStatus === "open" ? (
              <LinkButton href={newSubmissionPath(lang, slug, response.requirementId)} size="default">
                {t.submitCandidate}
              </LinkButton>
            ) : null}
            <TextLink standalone href={requirementSubmissionsPath(lang, slug, response.requirementId)}>
              {t.seeCandidates}
            </TextLink>
          </div>
        ) : null}
        {isLive(response.status) && !hidden && response.requirementStatus !== "open" ? (
          <Notice tone="info" role="status">
            {`${t.requirementIs[response.requirementStatus]} ${changeable ? t.stillChangeOrWithdraw : t.stillWithdraw}`}
          </Notice>
        ) : null}
        {isLive(response.status) && !hidden ? (
          <div className="flex flex-wrap gap-3">
            {changeable ? (
              <LinkButton href={responseEditPath(lang, slug, response.id)} size="default">
                {t.changeResponse}
              </LinkButton>
            ) : null}
            <WithdrawResponse slug={slug} responseId={response.id} />
          </div>
        ) : null}
      </section>

      <ResponseView
        lang={lang}
        response={response}
        view="partner"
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

      {isLive(response.status) || response.status === "shortlisted" || response.status === "selected" ? (
        <RequirementHistory
          lang={lang}
          id="changes"
          title={t.changesTitle}
          intro={t.changesIntro}
          empty={t.changesEmpty}
          versions={changes}
          names={names}
        />
      ) : null}

      <p>
        <TextLink standalone href={requirementHref}>
          {response.invitationId ? t.seeInvitation : t.seeJobOrder}
        </TextLink>
      </p>
    </div>
  );
}
