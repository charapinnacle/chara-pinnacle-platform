import type { Database } from "@chara-pinnacle/db-types";
import type { EmployerRequests, MatchingWorkers } from "@/lib/dashboard/connections";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardEmployerMessages } from "@/lib/i18n/messages/company/dashboard-employer";
import { submissionLabels } from "@/lib/i18n/messages/network/submission-labels";
import { pipelineSubmissionStages, type PipelineSubmissionStage } from "@/lib/submissions/presentation";

type RequirementStatus = Database["public"]["Enums"]["requirement_status"];

// An open or paused requirement as the dashboard lists it (FR-R5 AC3): the employer's own title and its counts.
export type NetworkRequirement = {
  id: string;
  title: string;
  status: RequirementStatus;
  closesOn: string | null;
  responses: number;
  selected: number;
  awaitingDecision: number;
  updatedUnseen: number;
  invitationsWaiting: number;
};

// The figures of release 2b, null while job orders are off (FR-R5 AC7).
export type RequirementFigures = {
  open: number;
  paused: number;
  drafts: number;
  listed: NetworkRequirement[];
  invitedPartners: number;
  invitedRecruitment: number;
  invitedStaffing: number;
  invitationsWaiting: number;
  invitationsAccepted: number;
  invitationsResponded: number;
  invitationsDeclined: number;
  responsesWaiting: number;
  responsesUpdated: number;
  responsesShortlisted: number;
  selectedPartners: number;
};

// The figures of get_employer_network_dashboard.
export type EmployerNetwork = {
  savedPartners: number;
  followedCompanies: number;
  requirements: RequirementFigures | null;
  // The approved candidates by pipeline stage, null while candidate submissions are off.
  submissionStages: Record<PipelineSubmissionStage, number> | null;
  // The employer's inquiries and workforce requests, null while messaging is off.
  requests: EmployerRequests | null;
  // The listed Find Workers cards fitting the open requirements and vacancies, null while Find Workers is off (FR-R5 AC5).
  matchingWorkers: MatchingWorkers | null;
};

export type RequirementAction = {
  kind: "decide" | "invite" | "responses";
  text: string;
};

// What the employer does next with one requirement (NFR-U4): decide on the responses that wait, invite partners while
// nobody was asked or answered, else read the responses.
export function requirementAction(requirement: NetworkRequirement, lang: Locale): RequirementAction {
  const t = dashboardEmployerMessages(lang);
  if (requirement.awaitingDecision > 0) return { kind: "decide", text: t.decideOn(requirement.awaitingDecision) };
  if (requirement.responses === 0 && requirement.invitationsWaiting === 0) return { kind: "invite", text: t.invitePartners };
  return { kind: "responses", text: t.seeResponses };
}

// The requirement whose responses to review first: the first listed one with a response waiting, preferring an update
// the employer has not opened.
export function firstWaiting(listed: readonly NetworkRequirement[]): NetworkRequirement | null {
  return listed.find((item) => item.updatedUnseen > 0) ?? listed.find((item) => item.awaitingDecision > 0) ?? null;
}

// The answers of the partners invited to open and paused requirements, those above 0, in the order an invitation moves.
export function invitationAnswerLines(figures: RequirementFigures, lang: Locale): { label: string; count: number }[] {
  const t = dashboardEmployerMessages(lang).answers;
  return [
    { label: t.waiting, count: figures.invitationsWaiting },
    { label: t.accepted, count: figures.invitationsAccepted },
    { label: t.responded, count: figures.invitationsResponded },
    { label: t.declined, count: figures.invitationsDeclined },
  ].filter((line) => line.count > 0);
}

// "3 partners: 2 recruitment, 1 staffing", the type at 0 left out.
export function invitedPartnersText(figures: RequirementFigures, lang: Locale): string {
  const t = dashboardEmployerMessages(lang);
  const parts = [
    figures.invitedRecruitment > 0 ? t.invitedRecruitment(figures.invitedRecruitment) : null,
    figures.invitedStaffing > 0 ? t.invitedStaffing(figures.invitedStaffing) : null,
  ].filter((part) => part !== null);
  const head = t.invitedPartners(figures.invitedPartners);
  return parts.length > 0 ? t.invitedSummary(head, parts.join(t.listSeparator)) : head;
}

// The pipeline stages that hold a candidate, in the order a submission moves; none when no candidate was submitted.
export function employerStageLines(
  stages: Record<PipelineSubmissionStage, number>,
  lang: Locale,
): { stage: PipelineSubmissionStage; label: string; count: number }[] {
  const labels = { ...submissionLabels(lang).employer, submitted: dashboardEmployerMessages(lang).newNotOpened };
  return pipelineSubmissionStages
    .filter((stage) => stages[stage] > 0)
    .map((stage) => ({ stage, label: labels[stage], count: stages[stage] }));
}
