import type { Database } from "@chara-pinnacle/db-types";
import { type Locale } from "@/lib/i18n/locale";
import { submissionLabels } from "@/lib/i18n/messages/network/submission-labels";
import type { StatusTone } from "@/lib/status-tone";

export type SubmissionStatus = Database["public"]["Enums"]["submission_status"];

export const SUBMISSION_LIMIT_KEY = "candidate_submissions_per_month";

// The status as the partner reads it (FR-O4 AC2, AC7, AC12): "Request sent" is the same for every address, and the
// stages after Submitted are the employer's (FR-O5). These are the English labels, for the pages not yet translated; a
// translated page reads submissionLabels(lang).partner.
export const partnerSubmissionLabels: Record<SubmissionStatus, string> = submissionLabels("en").partner;

export const submissionTones: Record<SubmissionStatus, StatusTone> = {
  awaiting_candidate: "warning",
  declined_by_candidate: "neutral",
  expired: "neutral",
  submitted: "info",
  viewed: "info",
  shortlisted: "info",
  interview: "info",
  offer: "success",
  hired: "success",
  rejected: "neutral",
  withdrawn: "neutral",
};

// Once the candidate approved, until they withdraw (withdraw_submission).
export function isWithdrawable(status: SubmissionStatus, approvedAt: string | null): boolean {
  return approvedAt !== null && status !== "withdrawn";
}

// The stages of an approved submission in the employer's pipeline (FR-O5): those of an application, with Submitted in
// place of Applied, in the same order.
export const pipelineSubmissionStages = [
  "submitted",
  "viewed",
  "shortlisted",
  "interview",
  "offer",
  "hired",
  "rejected",
  "withdrawn",
] as const satisfies readonly SubmissionStatus[];

export type PipelineSubmissionStage = (typeof pipelineSubmissionStages)[number];

// The English labels, for the pages not yet translated; a translated page reads submissionLabels(lang).employer.
export const employerSubmissionLabels: Record<PipelineSubmissionStage, string> = submissionLabels("en").employer;

export function isPipelineSubmissionStage(value: unknown): value is PipelineSubmissionStage {
  return typeof value === "string" && Object.hasOwn(employerSubmissionLabels, value);
}

// The label FR-O5 AC1 puts on every submitted candidate in the pipeline.
export function submittedByLabel(partnerName: string, lang: Locale): string {
  return submissionLabels(lang).submittedBy(partnerName);
}
