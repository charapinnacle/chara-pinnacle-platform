import { notFound } from "next/navigation";
import { AppealDecision } from "@/components/admin/appeal-decision";
import { StatusBadge } from "@/components/feedback/status-badge";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { DetailList } from "@/components/layout/detail-list";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getAppeal, type AppealDetail } from "@/lib/dal/admin-appeals";
import { formatDateTime } from "@/lib/i18n/format";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { appealsMessages } from "@/lib/i18n/messages/admin/appeals";
import { adminPath } from "@/lib/routes";
import { appealStatusTones } from "@/lib/validation/appeal";

type Texts = ReturnType<typeof appealsMessages>;

function targetName(t: Texts, targetType: string): string | undefined {
  return t.targets[targetType as keyof Texts["targets"]];
}

// The decision as a heading: a hidden job order, response or submission (V57) is named by its kind, not as a profile.
function decisionLabel(t: Texts, appeal: Pick<AppealDetail, "action" | "targetType">): string {
  if (appeal.action === "content_hidden" && appeal.targetType !== "partner_profile" && targetName(t, appeal.targetType)) {
    return t.hidden[appeal.targetType as keyof Texts["hidden"]];
  }
  return t.decisions[appeal.action as keyof Texts["decisions"]] ?? t.otherDecision;
}

// What a reversal undoes, as the dialog says it; a decision no longer in effect has nothing left to undo, and only a
// vacancy can also have been deleted since.
export function undoOf(appeal: AppealDetail, lang: Locale): string {
  const t = appealsMessages(lang);
  if (!appeal.inEffect) return appeal.targetType === "job" ? t.nothingUndoneOrDeleted : t.nothingUndone;
  if (appeal.action === "content_hidden" && appeal.targetType !== "partner_profile" && targetName(t, appeal.targetType)) {
    return t.shownAgain[appeal.targetType as keyof Texts["shownAgain"]];
  }
  return t.undo[appeal.action as keyof Texts["undo"]] ?? t.restored;
}

function targetLink(lang: Locale, appeal: AppealDetail) {
  const t = appealsMessages(lang);
  if (appeal.targetType === "job") return <TextLink href={adminPath(lang, `moderation/${appeal.targetId}`)}>{t.openVacancy}</TextLink>;
  if (!appeal.organizationId) return null;
  return <TextLink href={adminPath(lang, `organizations/${appeal.organizationId}`)}>{t.openOrganisation}</TextLink>;
}

// One appeal with the decision it is about (FR-S1 AC9, AC11): Trust & Safety decide it unless they took the decision; the
// Platform Administrator reads it. Never the name of the appellant.
export async function AppealView({ lang: param, id, canAct }: { lang: string; id: number; canAct: boolean }) {
  const appeal = await getAppeal(id);
  if (!appeal) notFound();
  const lang = asLocale(param);
  const t = appealsMessages(lang);
  const decision = decisionLabel(t, appeal);
  const subject = `${decision}: ${appeal.title}`;

  return (
    <div className="grid gap-page">
      <PageHeader title={t.heading(`A-${String(appeal.id).padStart(6, "0")}`)}>
        <TextLink standalone href={adminPath(lang, "appeals")}>
          {t.backToAppeals}
        </TextLink>
      </PageHeader>
      <Section id="decision" title={t.theDecision} description={t.asSent}>
        <DetailList
          items={[
            { label: t.columns.decision, value: decision },
            { label: targetName(t, appeal.targetType) ?? t.about, value: appeal.title },
            { label: t.columns.organisation, value: appeal.organizationName ?? t.noOrganization },
            { label: t.decided, value: formatDateTime(appeal.decidedOn, lang) },
            { label: t.statementOfReasons, value: <p className="whitespace-pre-line wrap-anywhere">{appeal.decisionReasons}</p> },
            ...(appeal.decisionReportId
              ? [{ label: t.report, value: <TextLink href={adminPath(lang, `reports/${appeal.decisionReportId}`)}>{t.openReport}</TextLink> }]
              : []),
            { label: t.inEffect, value: appeal.inEffect ? t.yes : appeal.targetType === "job" ? t.notInEffectOrDeleted : t.notInEffect },
          ]}
        />
        <div>{targetLink(lang, appeal)}</div>
      </Section>
      <Section id="appeal" title={t.appeal} description={t.asWritten}>
        <DetailList
          items={[
            { label: t.status, value: <StatusBadge status={appealStatusTones[appeal.status]}>{t.statuses[appeal.status]}</StatusBadge> },
            { label: t.columns.lodged, value: formatDateTime(appeal.lodgedAt, lang) },
            ...(appeal.status === "open"
              ? [
                  {
                    label: t.columns.due,
                    value: (
                      <>
                        {appeal.overdue ? (
                          <StatusBadge status="danger" className="me-2">
                            {t.overdue}
                          </StatusBadge>
                        ) : null}
                        <time dateTime={appeal.dueAt}>{formatDateTime(appeal.dueAt, lang)}</time>
                      </>
                    ),
                  },
                ]
              : []),
            { label: t.grounds, value: <p className="whitespace-pre-line wrap-anywhere">{appeal.grounds}</p> },
          ]}
        />
      </Section>
      <Section
        id="outcome"
        title={t.outcome}
        description={appeal.status === "open" ? t.outcomeDescription : undefined}
      >
        {appeal.status !== "open" ? (
          <DetailList
            items={[
              { label: t.result, value: t.statuses[appeal.status] },
              { label: t.decided, value: appeal.decidedAt ? formatDateTime(appeal.decidedAt, lang) : "" },
              { label: t.statementOfReasons, value: <p className="whitespace-pre-line wrap-anywhere">{appeal.reasons}</p> },
            ]}
          />
        ) : !canAct ? (
          <Notice tone="info" role="status">
            {t.readOnly}
          </Notice>
        ) : appeal.ownDecision ? (
          <Notice tone="info" role="status">
            {t.ownDecision}
          </Notice>
        ) : (
          <AppealDecision id={appeal.id} subject={subject} undo={undoOf(appeal, lang)} />
        )}
      </Section>
    </div>
  );
}
