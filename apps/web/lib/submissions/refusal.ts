import type { Locale } from "@/lib/i18n/locale";
import { submissionRefusalMessages } from "@/lib/i18n/messages/network/submission-refusals";
import { workforceSubmissionMessages } from "@/lib/i18n/messages/network/workforce-submission";
import { SUBMISSION_LIMIT_KEY } from "@/lib/submissions/presentation";
import { SUBMISSION_NOTE_MAX } from "@/lib/validation/submission";

type RefusalError = { code?: string; message: string; details?: string | null };

// A refusal of submit_candidate (FR-O4 AC2 to AC4, AC12): a field of the form, the plan's monthly limit (answered with
// the upgrade prompt), a message, or a fault the caller logs. The reply never tells whether an address has an account.
export type SubmitRefusal =
  | { kind: "field"; field: "email" | "note"; message: string }
  | { kind: "limit" }
  | { kind: "message"; message: string }
  | { kind: "fault" };

export function submitRefusal(error: RefusalError, lang: Locale): SubmitRefusal {
  const t = submissionRefusalMessages(lang);
  switch (error.message) {
    case "CHARA_INVALID_INPUT":
      if (error.details === "p_email") return { kind: "field", field: "email", message: workforceSubmissionMessages(lang).candidateEmailInvalid };
      if (error.details === "p_note") return { kind: "field", field: "note", message: workforceSubmissionMessages(lang).noteTooLong(SUBMISSION_NOTE_MAX) };
      return { kind: "fault" };
    case "CHARA_LIMIT_REACHED":
      return error.details === SUBMISSION_LIMIT_KEY ? { kind: "limit" } : { kind: "fault" };
    case "CHARA_FEATURE_NOT_IN_PLAN":
      return { kind: "message", message: t.plan };
    case "CHARA_CONSENT_REQUIRED":
      return { kind: "message", message: t.commitment };
    case "CHARA_INVALID_STATE":
      return { kind: "message", message: t.requirementNotOpen };
    case "CHARA_NOT_FOUND":
      return { kind: "message", message: t.requirementNotFound };
    case "CHARA_RATE_LIMITED":
      return { kind: "message", message: t.tooManyChanges };
    case "CHARA_FORBIDDEN":
      switch (error.details) {
        case "release_off":
          return { kind: "message", message: t.releaseOff };
        case "submissions_not_open":
          return { kind: "message", message: t.notOpenToYou };
        case "organization_suspended":
          return { kind: "message", message: t.suspended };
        case "not_listed":
        case "profile_hidden":
          return { kind: "message", message: t.notListed };
        default:
          return { kind: "message", message: t.notAllowed };
      }
    default:
      return { kind: "fault" };
  }
}

// A refusal of approve_submission or decline_submission (FR-O4 AC5, AC7, AC8): the documents (a field of the form), the
// passport fields still missing, a message, or a fault.
export type AnswerRefusal =
  | { kind: "field"; message: string }
  | { kind: "profile"; missing: string[] }
  | { kind: "message"; message: string }
  | { kind: "fault" };

export function answerRefusal(error: RefusalError, lang: Locale): AnswerRefusal {
  const t = submissionRefusalMessages(lang);
  switch (error.message) {
    case "CHARA_INVALID_INPUT":
      return error.details === "p_document_ids" ? { kind: "field", message: t.documents } : { kind: "fault" };
    case "CHARA_PROFILE_INCOMPLETE":
      return { kind: "profile", missing: (error.details ?? "").split(", ").filter(Boolean) };
    case "CHARA_DOCUMENT_NOT_SCANNED":
      return { kind: "message", message: t.scanning };
    case "CHARA_CONFLICT":
      return error.details === "already_submitted" ? { kind: "message", message: t.alreadySubmitted } : { kind: "fault" };
    case "CHARA_INVALID_STATE":
      if (error.details === "expired") return { kind: "message", message: t.expired };
      if (error.details === "submissions_closed") return { kind: "message", message: t.submissionsClosed };
      if (error.details === "requirement_not_open") return { kind: "message", message: t.closed };
      return { kind: "message", message: t.answered };
    case "CHARA_NOT_FOUND":
      return { kind: "message", message: t.requestNotFound };
    case "CHARA_FORBIDDEN":
      if (error.details === "release_off") return { kind: "message", message: t.releaseOff };
      if (error.details === "account_not_active") return { kind: "message", message: t.accountClosing };
      return { kind: "fault" };
    default:
      return { kind: "fault" };
  }
}

// A refusal of withdraw_submission (FR-O4 AC9). A submission already withdrawn is what the candidate asked for, so the
// caller answers it as done.
export function withdrawRefusal(
  error: RefusalError,
  lang: Locale,
): { kind: "withdrawn" } | { kind: "message"; message: string } | { kind: "fault" } {
  const t = submissionRefusalMessages(lang);
  if (error.message === "CHARA_INVALID_STATE") {
    return error.details === "withdrawn" ? { kind: "withdrawn" } : { kind: "message", message: t.notWithdrawable };
  }
  if (error.message === "CHARA_NOT_FOUND") return { kind: "message", message: t.notWithdrawable };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { kind: "message", message: t.releaseOff };
  return { kind: "fault" };
}
