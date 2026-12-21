import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { JobModerationBadge } from "@/components/admin/job-moderation-badge";
import { ReportPartnerDetails } from "@/components/admin/partner-moderation-details";
import { ReportDecision, type DecisionTarget } from "@/components/admin/report-decision";
import { ReportedMessageContext } from "@/components/admin/reported-message";
import { AccountStatusBadge } from "@/components/admin/account-status-badge";
import { ComplaintFileButton } from "@/components/admin/complaint-file-button";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { DetailList } from "@/components/layout/detail-list";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import {
  getComplaint,
  getReport,
  isReportInMyReview,
  type ComplaintDetail,
  type ReportDetail,
  type ReportItemContext,
} from "@/lib/dal/admin-reports";
import { feeText } from "@/lib/responses/presentation";
import { isReleased } from "@/lib/dal/release";
import { formatDate, formatDateTime } from "@/lib/i18n/format";
import { asLocale, isLocale, type Locale } from "@/lib/i18n/locale";
import { reportsMessages } from "@/lib/i18n/messages/admin/reports";
import { rich } from "@/lib/i18n/rich";
import { jobStatusLabels } from "@/lib/jobs/presentation";
import { adminPath, partnerProfilePath } from "@/lib/routes";
import { isPrivatePath } from "@/lib/seo/private-routes";
import {
  closesWithNote,
  decidedAfterReading,
  isFeeDemand,
  isParticipantReport,
  isReportItem,
  reportDecisionsFor,
  reportStatusTones,
} from "@/lib/validation/report";

type Texts = ReturnType<typeof reportsMessages>;

// The path was typed by a visitor, so it is a link only when it is a public page of the site: a staff member's click carries
// their session, and it must never reach a page that acts (a checkout, an export) or one for signed-in people.
function isPublicPage(path: string): boolean {
  return isLocale(path.split("/")[1]) && !isPrivatePath(path);
}

// What staff read of a job order, response or submission to decide on it: the text its organisation wrote and its state.
// A submission shows the partner's note and stage only; the candidate is never shown to staff.
function itemDetails(report: ReportDetail, lang: Locale): { label: string; value: ReactNode }[] {
  const t = reportsMessages(lang);
  const context: ReportItemContext = report.item?.context ?? {};
  const text = (value: string | null | undefined) => <p className="whitespace-pre-line wrap-anywhere">{value ?? ""}</p>;
  const rows: { label: string; value: ReactNode }[] = [];
  if (report.targetType === "requirement") {
    rows.push({ label: t.targets.requirement, value: context.title ?? t.notAvailable });
    if (context.workers_needed !== undefined) rows.push({ label: t.workers, value: String(context.workers_needed) });
    if (context.country_code) rows.push({ label: t.destination, value: [context.city_region, context.country_code].filter(Boolean).join(", ") });
    if (context.skills) rows.push({ label: t.skills, value: text(context.skills) });
  } else {
    rows.push({ label: t.targets.requirement, value: context.requirement_title ?? t.notAvailable });
  }
  if (report.targetType === "partner_response") {
    if (context.capacity !== undefined) rows.push({ label: t.capacity, value: String(context.capacity) });
    if (context.experience_note) rows.push({ label: t.experience, value: text(context.experience_note) });
    if (context.timeline_note) rows.push({ label: t.timeline, value: text(context.timeline_note) });
    if (context.fee_model) rows.push({ label: t.fee, value: feeText(context.fee_model, context.fee_amount ?? null, context.fee_currency ?? null, lang) });
    if (context.notes) rows.push({ label: t.notes, value: text(context.notes) });
  }
  if (report.targetType === "candidate_submission") {
    const stage = context.status;
    if (stage && stage in t.submissionStages) rows.push({ label: t.stage, value: t.submissionStages[stage as keyof Texts["submissionStages"]] });
    if (context.note) rows.push({ label: t.partnersNote, value: text(context.note) });
  }
  if (report.item?.moderationState) rows.push({ label: t.visibility, value: <JobModerationBadge lang={lang} state={report.item.moderationState} /> });
  return rows;
}

// A message or a contact request: who sent it and its state with the page; its text only on the handler's audited
// opening (NFR-C5).
function SentItem({ lang, report, reading }: { lang: Locale; report: ReportDetail; reading: boolean }) {
  const t = reportsMessages(lang);
  const { organization } = report;
  const kind = report.targetType === "contact_request" ? "contact_request" : "message";
  const context: ReportItemContext = report.item?.context ?? {};
  const details: { label: string; value: ReactNode }[] = [
    { label: t.sentBy, value: organization?.name ?? t.aCandidate },
    ...(organization ? [{ label: t.organisationStatus, value: <AccountStatusBadge lang={lang} status={organization.status} /> }] : []),
    ...(kind === "contact_request" ? [{ label: t.vacancyOffered, value: context.job_title ?? t.none }] : []),
    ...(report.item?.moderationState ? [{ label: t.visibility, value: <JobModerationBadge lang={lang} state={report.item.moderationState} /> }] : []),
  ];
  return (
    <div className="grid gap-4">
      <DetailList items={details} />
      {reading ? (
        <ReportedMessageContext reportId={report.id} kind={kind} />
      ) : (
        <p className="text-body text-muted-foreground">{kind === "contact_request" ? t.contactRequestHidden : t.messageHidden}</p>
      )}
    </div>
  );
}

// What a complaint adds: the date, the outcome asked for, the reference (as text, never a link a staff session would
// follow) and the files, each opened through the broker once checked.
function ComplaintTarget({ lang, complaint }: { lang: Locale; complaint: ComplaintDetail }) {
  const t = reportsMessages(lang);
  return (
    <div className="grid gap-4">
      <DetailList
        items={[
          { label: t.whenItHappened, value: complaint.incidentOn ? formatDate(complaint.incidentOn, lang) : t.notGiven },
          { label: t.outcomeAskedFor, value: <p className="whitespace-pre-line wrap-anywhere">{complaint.requestedOutcome}</p> },
          {
            label: t.columns.reference,
            value: complaint.relatedReference ? (
              <span dir="ltr" className="wrap-anywhere">
                {complaint.relatedReference}
              </span>
            ) : (
              t.none
            ),
          },
        ]}
      />
      {complaint.files.length === 0 ? (
        <p className="text-body text-muted-foreground">{t.noFiles}</p>
      ) : (
        <ul aria-label={t.files} className="grid gap-2">
          {complaint.files.map((file) => (
            <li key={file.id} className="flex flex-wrap items-center justify-between gap-2 border-b pb-2">
              <span className="wrap-anywhere">
                {file.fileName} <span className="text-small text-muted-foreground">({t.fileStates[file.scanStatus]})</span>
              </span>
              {file.scanStatus === "skipped" || file.scanStatus === "clean" ? <ComplaintFileButton fileId={file.id} fileName={file.fileName} /> : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Target({ lang, report, canAct, reading }: { lang: Locale; report: ReportDetail; canAct: boolean; reading: boolean }) {
  const t = reportsMessages(lang);
  const { job, organization } = report;
  if (report.targetType === "message" || report.targetType === "contact_request") return <SentItem lang={lang} report={report} reading={reading} />;
  if (isReportItem(report.targetType)) {
    return (
      <div className="grid gap-3">
        <DetailList
          items={[
            ...itemDetails(report, lang),
            ...(organization
              ? [
                  { label: t.organisation, value: organization.name },
                  { label: t.organisationStatus, value: <AccountStatusBadge lang={lang} status={organization.status} /> },
                ]
              : []),
          ]}
        />
        {report.targetType === "candidate_submission" ? <p className="text-body text-muted-foreground">{t.submissionNotShown}</p> : null}
        {organization ? (
          <TextLink standalone href={adminPath(lang, `organizations/${organization.id}`)}>
            {t.openOrganisation}
          </TextLink>
        ) : null}
      </div>
    );
  }
  if (report.targetType === "content" && report.contentPath) {
    return (
      <DetailList
        items={[
          {
            label: t.targets.content,
            value: isPublicPage(report.contentPath) ? (
              <TextLink href={report.contentPath}>{report.contentPath}</TextLink>
            ) : (
              <span dir="ltr" className="font-mono wrap-anywhere">
                {report.contentPath}
              </span>
            ),
          },
        ]}
      />
    );
  }
  if (report.targetType === "profile") {
    return (
      <div className="grid gap-3">
        <DetailList
          items={[
            { label: t.vacancyAppliedTo, value: job?.title ?? t.notAvailable },
            { label: t.organisation, value: organization?.name ?? t.notAvailable },
          ]}
        />
        <p className="text-body text-muted-foreground">{t.profileNotShown}</p>
      </div>
    );
  }
  return (
    <div className="grid gap-3">
      <DetailList
        items={[
          ...(job && report.targetType === "job"
            ? [
                { label: t.targets.job, value: job.title },
                { label: t.status, value: jobStatusLabels(lang)[job.status] },
                { label: t.visibility, value: <JobModerationBadge lang={lang} state={job.moderationState} /> },
              ]
            : []),
          ...(organization
            ? [
                { label: t.organisation, value: organization.name },
                { label: t.organisationStatus, value: <AccountStatusBadge lang={lang} status={organization.status} /> },
              ]
            : []),
          ...(organization?.moderationState
            ? [{ label: t.targets.partner_profile, value: <JobModerationBadge lang={lang} state={organization.moderationState} /> }]
            : []),
        ]}
      />
      <div className="flex flex-wrap gap-x-6">
        {organization?.status === "active" && report.targetType === "partner_profile" ? (
          <TextLink standalone href={partnerProfilePath(lang, organization.slug)}>
            {t.openPublicProfile}
          </TextLink>
        ) : null}
        {organization ? (
          <TextLink standalone href={adminPath(lang, `organizations/${organization.id}`)}>
            {t.openOrganisationToSuspend}
          </TextLink>
        ) : null}
        {job && canAct ? (
          <TextLink standalone href={adminPath(lang, `moderation/${job.id}`)}>
            {t.openVacancyToHide}
          </TextLink>
        ) : null}
      </div>
      {organization?.moderationState ? (
        <Suspense fallback={<LoadingSkeleton rows={2} />}>
          <ReportPartnerDetails lang={lang} organizationId={organization.id} />
        </Suspense>
      ) : null}
    </div>
  );
}

// What the decision dialog names: the kind and title of the target and the organisation it belongs to.
function decisionTarget(report: ReportDetail, t: Texts): DecisionTarget {
  const named = { kind: t.targets[report.targetType], hideTitle: t.hideTarget[report.targetType] };
  const organization = report.organization?.name ?? null;
  if (report.targetType === "job") return { ...named, title: report.job?.title ?? t.notAvailable, organization };
  if (report.targetType === "content") return { ...named, title: report.contentPath ?? t.notAvailable, organization: null };
  if (report.targetType === "complaint") return { ...named, title: t.categories[report.category], organization: null };
  if (report.targetType === "message") return { ...named, title: t.messageInConversation, organization };
  if (report.targetType === "contact_request") {
    return { ...named, title: report.item?.context.job_title ?? t.contactRequestWithoutVacancy, organization };
  }
  if (report.targetType === "requirement") return { ...named, title: report.item?.context.title ?? t.notAvailable, organization };
  if (report.targetType === "partner_response" || report.targetType === "candidate_submission") {
    return { ...named, title: report.item?.context.requirement_title ?? t.notAvailable, organization };
  }
  return { ...named, title: report.targetType === "profile" ? t.candidateNotShown : (organization ?? t.notAvailable), organization };
}

// The decision recorded on a closed report; hiding an item of the job order network names the kind of item.
function decisionLabel(decision: string, targetType: ReportDetail["targetType"], t: Texts): string {
  if (decision === "content_hidden" && isParticipantReport(targetType)) return t.itemHidden[targetType];
  return t.decisions[decision as keyof Texts["decisions"]] ?? decision;
}

export async function ReportView({ lang: param, id, canAct }: { lang: string; id: number; canAct: boolean }) {
  const lang = asLocale(param);
  const t = reportsMessages(lang);
  const [report, released] = await Promise.all([getReport(id), isReleased("release_partner_directories")]);
  if (!report) notFound();
  const complaint = report.targetType === "complaint" ? await getComplaint(report.id) : null;
  const afterReading = decidedAfterReading(report.targetType);
  const reading = canAct && afterReading && report.status === "in_review" && (await isReportInMyReview(report.id));

  return (
    <div className="grid gap-page">
      <PageHeader title={t.heading(report.reference)}>
        <TextLink standalone href={adminPath(lang, "reports")}>
          {t.backToReports}
        </TextLink>
      </PageHeader>
      <Section id="report" title={t.report} description={t.asWritten}>
        <DetailList
          items={[
            { label: t.about, value: t.targets[report.targetType] },
            {
              label: t.columns.category,
              value: isFeeDemand(report.category) ? (
                <>
                  <StatusBadge status="danger" className="me-2">
                    {t.feeDemand}
                  </StatusBadge>
                  {t.categories[report.category]}
                </>
              ) : (
                t.categories[report.category]
              ),
            },
            { label: t.status, value: <StatusBadge status={reportStatusTones[report.status]}>{t.statuses[report.status]}</StatusBadge> },
            { label: t.columns.reported, value: formatDateTime(report.createdAt, lang) },
            ...(report.status === "new" || report.status === "in_review"
              ? [
                  {
                    label: t.columns.firstLookDue,
                    value: (
                      <>
                        {report.overdue ? (
                          <StatusBadge status="danger" className="me-2">
                            {t.overdue}
                          </StatusBadge>
                        ) : null}
                        <time dateTime={report.dueAt}>{formatDateTime(report.dueAt, lang)}</time>
                      </>
                    ),
                  },
                  { label: t.decisionDue, value: <time dateTime={report.decisionDueAt}>{formatDateTime(report.decisionDueAt, lang)}</time> },
                ]
              : []),
            {
              label: t.reporter,
              value:
                report.reporterKind === "account"
                  ? t.signedInAccount
                  : report.reporterEmail
                    ? rich(t.visitorWithEmail, { email: () => <span dir="ltr">{report.reporterEmail}</span> })
                    : t.visitorNoEmail,
            },
            { label: t.text, value: <p className="whitespace-pre-line">{report.details}</p> },
          ]}
        />
      </Section>
      <Section id="target" title={t.whatAbout}>
        {complaint ? <ComplaintTarget lang={lang} complaint={complaint} /> : <Target lang={lang} report={report} canAct={canAct} reading={reading} />}
      </Section>
      <Section
        id="decision"
        title={t.decision}
        description={report.resolutionNote ? undefined : complaint ? t.closeComplaint : released ? t.decideReleased : t.decidePhase1}
      >
        {report.status === "new" || report.status === "in_review" ? (
          canAct ? (
            <div className="grid gap-4">
              {afterReading && report.status === "in_review" && !reading ? (
                <Notice tone="info" role="status">
                  {t.anotherInReview}
                </Notice>
              ) : null}
              <ReportDecision
              id={report.id}
              status={report.status}
              reference={report.reference}
              signedIn={report.reporterKind === "account"}
              target={decisionTarget(report, t)}
              decisions={released && (!afterReading || reading) ? reportDecisionsFor(report) : []}
              takeOver={afterReading && report.status === "in_review" && !reading}
              closeWithNote={!released || closesWithNote(report.targetType)}
              dismissWithNote={!released}
              />
            </div>
          ) : (
            <Notice tone="info" role="status">
              {t.readOnly}
            </Notice>
          )
        ) : (
          <DetailList
            items={[
              { label: t.outcome, value: t.statuses[report.status] },
              ...(report.decision ? [{ label: t.decision, value: decisionLabel(report.decision, report.targetType, t) }] : []),
              { label: t.closed, value: report.handledAt ? formatDateTime(report.handledAt, lang) : "" },
              { label: t.statementOfReasons, value: <p className="whitespace-pre-line">{report.resolutionNote}</p> },
            ]}
          />
        )}
      </Section>
    </div>
  );
}
