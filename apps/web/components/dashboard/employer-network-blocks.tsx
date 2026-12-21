import { BlockCard, Figure } from "@/components/dashboard/block-card";
import { SummaryCard } from "@/components/dashboard/summary-card";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { LinkButton } from "@/components/layout/link-button";
import {
  employerStageLines,
  firstWaiting,
  invitationAnswerLines,
  invitedPartnersText,
  requirementAction,
  type NetworkRequirement,
  type RequirementFigures,
} from "@/lib/dashboard/employer-network";
import { formatCount, formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardMessages } from "@/lib/i18n/messages/company/dashboard";
import { dashboardConnectionMessages } from "@/lib/i18n/messages/company/dashboard-connections";
import { dashboardEmployerMessages } from "@/lib/i18n/messages/company/dashboard-employer";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { requirementStatusTones } from "@/lib/requirements/presentation";
import {
  followingPath,
  requirementPartnersPath,
  requirementResponsesComparePath,
  requirementResponsesPath,
  requirementsPath,
  savedPartnersPath,
  submissionPipelinePath,
} from "@/lib/routes";
import type { PipelineSubmissionStage } from "@/lib/submissions/presentation";

type Place = { lang: Locale; slug: string };

function RequirementItem({ requirement, lang, slug }: Place & { requirement: NetworkRequirement }) {
  const t = dashboardEmployerMessages(lang);
  const action = requirementAction(requirement, lang);
  const href =
    action.kind === "invite" ? requirementPartnersPath(lang, slug, requirement.id) : requirementResponsesPath(lang, slug, requirement.id);
  return (
    <li className="grid gap-1 border-t border-border pt-3 first:border-t-0 first:pt-0">
      <span className="flex flex-wrap items-center gap-2">
        <span className="text-body font-medium">{requirement.title}</span>
        <StatusBadge status={requirementStatusTones[requirement.status]}>
          <span className="sr-only">{dashboardMessages(lang).status}</span>
          {requirementLabels(lang).status[requirement.status]}
        </StatusBadge>
        {requirement.updatedUnseen > 0 ? <StatusBadge status="warning">{responseLabels(lang).updatedBadge}</StatusBadge> : null}
      </span>
      <span className="text-small text-muted-foreground">
        {t.responses(requirement.responses)}
        <span className="sr-only">{t.responsesTo(requirement.title)}</span>
        {requirement.selected > 0 ? t.selected(requirement.selected) : null}
        {requirement.invitationsWaiting > 0 ? t.invitedNoAnswer(requirement.invitationsWaiting) : null}
        {requirement.closesOn ? t.closes(formatDate(requirement.closesOn, lang)) : null}
      </span>
      <TextLink href={href} className="justify-self-start text-small">
        {action.text}
        <span className="sr-only">{t.forRequirement(requirement.title)}</span>
      </TextLink>
    </li>
  );
}

// The open and paused workforce requirements with their responses and next action (FR-R5 AC3, AC9, NFR-U4).
export function RequirementsCard({ figures, lang, slug, canManage }: Place & { figures: RequirementFigures; canManage: boolean }) {
  const t = dashboardEmployerMessages(lang);
  const live = figures.open + figures.paused;
  if (live === 0) {
    return (
      <BlockCard id="requirements-heading" title={t.workforceRequirements}>
        <p className="text-body text-muted-foreground">{canManage ? t.postToAsk : t.ownerPostsRequirements}</p>
        {figures.drafts > 0 ? <p className="text-small text-muted-foreground">{t.draftsNotPublished(figures.drafts)}</p> : null}
        {canManage ? (
          figures.drafts > 0 ? (
            <TextLink standalone href={requirementsPath(lang, slug)}>
              {t.publishDraft}
            </TextLink>
          ) : (
            <LinkButton href={`${requirementsPath(lang, slug)}/new`} className="justify-self-start">
              {t.postWorkforceRequirement}
            </LinkButton>
          )
        ) : null}
      </BlockCard>
    );
  }
  const more = live - figures.listed.length;
  return (
    <BlockCard id="requirements-heading" title={t.workforceRequirements}>
      <dl className="grid grid-cols-3 gap-3">
        <Figure label={t.open}>{formatCount(figures.open, lang)}</Figure>
        {figures.paused > 0 ? <Figure label={t.paused}>{formatCount(figures.paused, lang)}</Figure> : null}
        {figures.drafts > 0 ? <Figure label={t.drafts}>{formatCount(figures.drafts, lang)}</Figure> : null}
      </dl>
      <ul aria-labelledby="requirements-heading" className="grid gap-3">
        {figures.listed.map((requirement) => (
          <RequirementItem key={requirement.id} requirement={requirement} lang={lang} slug={slug} />
        ))}
      </ul>
      <TextLink standalone href={requirementsPath(lang, slug)}>
        {more > 0 ? t.seeAllRequirements(live) : t.seeYourRequirements}
      </TextLink>
    </BlockCard>
  );
}

// The partners invited to open and paused requirements, their answers and the partners selected (FR-R5 AC4, AC9).
export function PartnersCard({ figures, findPartnersHref, lang }: { figures: RequirementFigures; findPartnersHref: string; lang: Locale }) {
  const t = dashboardEmployerMessages(lang);
  const answers = invitationAnswerLines(figures, lang);
  const empty = figures.invitedPartners === 0 && figures.selectedPartners === 0;
  return (
    <BlockCard id="partners-heading" title={t.partnersInvitedSelected}>
      {empty ? (
        <p className="text-body text-muted-foreground">{t.inviteFromRequirement}</p>
      ) : (
        <dl className="grid gap-3">
          {figures.invitedPartners > 0 ? <Figure label={t.invited}>{invitedPartnersText(figures, lang)}</Figure> : null}
          {answers.map((line) => (
            <Figure key={line.label} label={line.label}>
              {formatCount(line.count, lang)}
            </Figure>
          ))}
          {figures.selectedPartners > 0 ? <Figure label={t.selectedPartners}>{formatCount(figures.selectedPartners, lang)}</Figure> : null}
        </dl>
      )}
      <TextLink standalone href={findPartnersHref}>
        {dashboardConnectionMessages(lang).findPartners}
      </TextLink>
    </BlockCard>
  );
}

// The responses waiting for the employer's decision, with those updated since last opened (FR-O2 AC9, FR-O3).
export function ResponsesWaitingCard({ figures, lang, slug }: Place & { figures: RequirementFigures }) {
  const t = dashboardEmployerMessages(lang);
  const first = firstWaiting(figures.listed);
  return (
    <BlockCard id="responses-waiting-heading" title={t.responsesWaitingTitle}>
      {figures.responsesWaiting === 0 ? (
        <>
          <p className="text-body text-muted-foreground">
            {figures.responsesShortlisted > 0 ? t.noNewResponse(figures.responsesShortlisted) : t.noResponseWaits}
          </p>
          <TextLink standalone href={requirementsPath(lang, slug)}>
            {t.seeYourRequirements}
          </TextLink>
        </>
      ) : (
        <>
          <dl className="grid gap-3">
            <Figure label={t.waitingForDecision}>
              <span className="text-figure tabular-nums">{formatCount(figures.responsesWaiting, lang)}</span>
            </Figure>
            {figures.responsesUpdated > 0 ? (
              <Figure label={t.updatedSinceOpened}>
                <span className="flex items-center gap-2">
                  {formatCount(figures.responsesUpdated, lang)}
                  <StatusBadge status="warning">{responseLabels(lang).updatedBadge}</StatusBadge>
                </span>
              </Figure>
            ) : null}
            {figures.responsesShortlisted > 0 ? <Figure label={t.shortlisted}>{formatCount(figures.responsesShortlisted, lang)}</Figure> : null}
          </dl>
          {first ? (
            <TextLink standalone href={requirementResponsesComparePath(lang, slug, first.id)}>
              {t.compareResponsesTo(first.title)}
            </TextLink>
          ) : (
            <TextLink standalone href={requirementsPath(lang, slug)}>
              {t.seeYourRequirements}
            </TextLink>
          )}
        </>
      )}
    </BlockCard>
  );
}

// The candidates partners submitted and the workers approved, by stage of the pipeline, new ones first (FR-O5).
export function EmployerSubmissionsCard({ stages, lang, slug }: Place & { stages: Record<PipelineSubmissionStage, number> }) {
  const t = dashboardEmployerMessages(lang);
  const lines = employerStageLines(stages, lang);
  return (
    <BlockCard id="employer-submissions-heading" title={t.submittedCandidates}>
      {lines.length === 0 ? (
        <>
          <p className="text-body text-muted-foreground">{t.noCandidatesYet}</p>
          <TextLink standalone href={requirementsPath(lang, slug)}>
            {t.seeYourRequirements}
          </TextLink>
        </>
      ) : (
        <>
          <dl className="grid gap-3 sm:grid-cols-2">
            {lines.map((line) => (
              <Figure key={line.stage} label={line.label}>
                <TextLink
                  href={submissionPipelinePath(lang, slug, {
                    stage: line.stage,
                  })}
                  aria-label={`${line.label}: ${formatCount(line.count, lang)}`}
                >
                  {formatCount(line.count, lang)}
                </TextLink>
              </Figure>
            ))}
          </dl>
          <TextLink standalone href={submissionPipelinePath(lang, slug, stages.submitted > 0 ? { stage: "submitted" } : {})}>
            {stages.submitted > 0 ? t.reviewNewCandidates(stages.submitted) : t.seeSubmittedCandidates}
          </TextLink>
        </>
      )}
    </BlockCard>
  );
}

// The partners the organisation saved (FR-L4 AC10, FR-R5 AC4, AC9); a suspended partner is not counted.
export function SavedPartnersCard({ count, findPartnersHref, lang, slug }: Place & { count: number; findPartnersHref: string }) {
  const t = dashboardEmployerMessages(lang);
  if (count > 0) return <SummaryCard label={t.savedPartners} value={count} href={savedPartnersPath(lang, slug)} lang={lang} />;
  return (
    <BlockCard id="saved-partners-heading" title={t.savedPartners}>
      <p className="text-body text-muted-foreground">{t.savePartnersHint}</p>
      <TextLink standalone href={findPartnersHref}>
        {dashboardConnectionMessages(lang).findPartners}
      </TextLink>
    </BlockCard>
  );
}

// The companies the user follows (FR-L4 AC10).
export function FollowedCompaniesCard({ count, findPartnersHref, lang }: { count: number; findPartnersHref: string; lang: Locale }) {
  const t = dashboardEmployerMessages(lang);
  if (count > 0) return <SummaryCard label={t.followedCompanies} value={count} href={followingPath(lang)} lang={lang} />;
  return (
    <BlockCard id="followed-heading" title={t.followedCompanies}>
      <p className="text-body text-muted-foreground">{t.followHint}</p>
      <TextLink standalone href={findPartnersHref}>
        {dashboardConnectionMessages(lang).findPartners}
      </TextLink>
    </BlockCard>
  );
}
