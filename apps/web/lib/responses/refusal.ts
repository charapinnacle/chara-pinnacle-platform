import type { Locale } from "@/lib/i18n/locale";
import { responseRefusalMessages } from "@/lib/i18n/messages/network/response-refusals";
import { responseStatuses, type ResponseStatus } from "@/lib/responses/presentation";
import {
  DECISION_NOTE_MAX,
  EXPERIENCE_MAX,
  EXPERIENCE_MIN,
  NOTES_MAX,
  TIMELINE_MAX,
  WITHDRAWAL_REASON_MAX,
  type ResponseFormInput,
} from "@/lib/validation/response";

type RefusalError = { code?: string; message: string; details?: string | null };

export const RESPONSE_LIMIT_KEY = "job_order_responses_per_month";

// A refusal of respond_to_invitation or update_response: a field of the form; the plan's monthly limit, which the page
// answers with the upgrade prompt (V13); the licence a destination needs, which the page names; a message; or a fault the
// caller logs. No SQL text or detail of an unexpected error reaches the screen. retry tells the form to offer a reload
// (stale) or to read its documents again (documents).
export type ResponseRefusal =
  | { kind: "field"; field: keyof ResponseFormInput; message: string }
  | { kind: "limit" }
  | { kind: "licence"; country: string }
  | { kind: "message"; message: string; retry?: ResponseRetry }
  | { kind: "fault" };

export type ResponseRetry = "stale" | "documents";

function fieldOfDetail(detail: string, lang: Locale): [keyof ResponseFormInput, string] | undefined {
  const t = responseRefusalMessages(lang);
  const fields: Record<string, [keyof ResponseFormInput, string]> = {
    capacity: ["capacity", t.capacityWhole],
    available_from: ["availableFrom", t.availableFromLate],
    experience_note: ["experienceNote", t.experienceLength(EXPERIENCE_MIN, EXPERIENCE_MAX)],
    timeline_note: ["timelineNote", t.atMostCharacters(TIMELINE_MAX)],
    notes: ["notes", t.atMostCharacters(NOTES_MAX)],
    fee_model: ["feeModel", t.feeModelRequired],
    fee_model_for_kind: ["feeModel", t.feeModelForKind],
  };
  return Object.hasOwn(fields, detail) ? fields[detail] : undefined;
}

function statusOf(detail: string | null | undefined): ResponseStatus | undefined {
  return responseStatuses.find((status) => status === detail);
}

// The refusals every response function shares: who may act, the release, the organisation and the quota of audited
// writes.
function sharedRefusal(error: RefusalError, notFound: string, lang: Locale): { kind: "message"; message: string } | null {
  const t = responseRefusalMessages(lang);
  if (error.message === "CHARA_FORBIDDEN") {
    if (error.details === "release_off") return { kind: "message", message: t.releaseOff };
    if (error.details === "organization_suspended") return { kind: "message", message: t.suspended };
    if (error.details === "not_listed" || error.details === "profile_hidden") return { kind: "message", message: t.notListed };
    if (error.details === "served_country_missing" || error.details === "occupation_missing") {
      return { kind: "message", message: t.conditions };
    }
    return { kind: "message", message: t.notAllowed };
  }
  if (error.code === "42501") return { kind: "message", message: t.notAllowed };
  if (error.message === "CHARA_NOT_FOUND" || error.code === "P0002") return { kind: "message", message: notFound };
  if (error.message === "CHARA_RATE_LIMITED") return { kind: "message", message: t.tooManyChanges };
  return null;
}

function stateMessage(detail: string | null | undefined, lang: Locale): string {
  const t = responseRefusalMessages(lang);
  if (detail === "hidden") return t.hidden;
  if (detail === "requirement_not_open") return t.notOpen;
  if (detail === "requirement_closed") return t.closed;
  const status = statusOf(detail);
  return status ? t.notChangeable[status] : t.responseNotFound;
}

export function responseRefusal(error: RefusalError, lang: Locale): ResponseRefusal {
  const t = responseRefusalMessages(lang);
  if (error.message === "CHARA_INVALID_INPUT") {
    const detail = error.details ?? "";
    const above = /^capacity_above_allowed:(\d+)$/.exec(detail);
    if (above) return { kind: "field", field: "capacity", message: t.capacityAbove(Number(above[1])) };
    const field = fieldOfDetail(detail, lang);
    return field ? { kind: "field", field: field[0], message: field[1] } : { kind: "fault" };
  }
  // The table's check of the fee (23514) and the list of currencies (23503), FR-O2 AC3.
  if (error.code === "23514") return { kind: "field", field: "feeAmount", message: t.feeRules };
  if (error.code === "23503") return { kind: "field", field: "feeCurrency", message: t.currencyRequired };
  if (error.message === "CHARA_DOCUMENT_NOT_SCANNED") {
    return { kind: "message", message: error.details === "upload_missing" ? t.uploadMissing : t.scanning, retry: "documents" };
  }
  if (error.message === "CHARA_LIMIT_REACHED") return error.details === RESPONSE_LIMIT_KEY ? { kind: "limit" } : { kind: "fault" };
  if (error.message === "CHARA_LICENCE_REQUIRED" && error.details) return { kind: "licence", country: error.details };
  if (error.message === "CHARA_FEATURE_NOT_IN_PLAN") return { kind: "message", message: t.plan };
  if (error.message === "CHARA_CONSENT_REQUIRED") return { kind: "message", message: t.commitment };
  if (error.message === "CHARA_CONFLICT") {
    if (error.details === "stale") return { kind: "message", message: t.stale, retry: "stale" };
    if (error.details === "already_responded") return { kind: "message", message: t.alreadyResponded };
    return { kind: "fault" };
  }
  if (error.message === "CHARA_INVALID_STATE") return { kind: "message", message: stateMessage(error.details, lang) };
  return sharedRefusal(error, t.notFound, lang) ?? { kind: "fault" };
}

// A refusal of withdraw_response: the reason (a field of the dialog), a response that is no longer live with its
// status, or a shared refusal.
export function withdrawRefusal(
  error: RefusalError,
  lang: Locale,
): { kind: "field"; message: string } | { kind: "message"; message: string } | { kind: "fault" } {
  const t = responseRefusalMessages(lang);
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "p_reason") {
    return { kind: "field", message: t.atMostCharacters(WITHDRAWAL_REASON_MAX) };
  }
  if (error.message === "CHARA_INVALID_STATE") {
    if (error.details === "hidden") return { kind: "message", message: t.hidden };
    const status = statusOf(error.details);
    return { kind: "message", message: status ? t.notWithdrawable[status] : t.responseNotFound };
  }
  return sharedRefusal(error, t.responseNotFound, lang) ?? { kind: "fault" };
}

// What the document-url function answered for a response document (V45).
export const documentRefusals = [
  "invalid_file",
  "bad_request",
  "forbidden",
  "not_found",
  "not_scanned",
  "documents_limit",
  "response_limit",
  "cannot_respond",
  "invalid_state",
  "rate_limited",
  "unauthorized",
  "unavailable",
] as const;
export type DocumentRefusal = (typeof documentRefusals)[number];

export function documentRefusalMessage(refusal: DocumentRefusal, limitText: string, lang: Locale): string {
  const t = responseRefusalMessages(lang).documents;
  switch (refusal) {
    case "invalid_file":
    case "bad_request":
      return t.invalidFile;
    case "documents_limit":
      return `${limitText}.`;
    case "not_scanned":
      return t.notScanned;
    case "response_limit":
      return t.responseLimit;
    case "cannot_respond":
      return t.cannotRespond;
    case "invalid_state":
      return t.invalidState;
    case "rate_limited":
      return t.rateLimited;
    case "forbidden":
    case "not_found":
    case "unauthorized":
      return t.unavailable;
    case "unavailable":
      return t.serviceDown;
  }
}

// A refusal of decide_response or set_submissions_allowed (FR-O3 AC3 to AC5, AC8, AC9): the note (a field of the
// dialog), a move the response no longer allows, a requirement that is no longer open or paused, or a shared refusal.
export function decisionRefusal(
  error: RefusalError,
  lang: Locale,
): { kind: "field"; message: string } | { kind: "message"; message: string } | { kind: "fault" } {
  const t = responseRefusalMessages(lang);
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "p_note") {
    return { kind: "field", message: t.atMostCharacters(DECISION_NOTE_MAX) };
  }
  if (error.message === "CHARA_INVALID_TRANSITION") return { kind: "message", message: t.decisions.decided };
  if (error.message === "CHARA_INVALID_STATE") {
    return {
      kind: "message",
      message: error.details === "requirement_not_open" ? t.decisions.notOpen : t.decisions.notShortlisted,
    };
  }
  // The role check of private.assert_org_manager: no member of the employer, below admin, or not at aal2.
  if (error.message === "CHARA_FORBIDDEN" && (!error.details || error.details === "aal2_required")) {
    return { kind: "message", message: t.decisions.notAllowed };
  }
  return sharedRefusal(error, t.responseNotFound, lang) ?? { kind: "fault" };
}
