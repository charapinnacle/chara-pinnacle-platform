import type { Database } from "@chara-pinnacle/db-types";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { contactRequestPresentationMessages } from "@/lib/i18n/messages/network/contact-requests-presentation";
import type { StatusTone } from "@/lib/status-tone";

export type ContactRequestStatus = Database["public"]["Enums"]["contact_request_status"];

export const contactRequestStatuses = ["pending", "accepted", "declined", "expired", "withdrawn"] as const satisfies readonly ContactRequestStatus[];

// The bound of the check on contact_requests.message (FR-Q3 AC2).
export const CONTACT_MESSAGE_MAX = 1_000;

export const contactRequestTones: Record<ContactRequestStatus, StatusTone> = {
  pending: "warning",
  accepted: "success",
  declined: "neutral",
  expired: "neutral",
  withdrawn: "neutral",
};

// The status as the organisation that sent the request reads it (FR-Q3 AC8, AC10): a decline has no reason, an expiry is
// "No answer".
export function sentStatusLabel(status: ContactRequestStatus, lang: Locale): string {
  return contactRequestPresentationMessages(lang).sentStatus[status];
}

// The periods of the public settings contact_request_repeat_days, contact_request_decline_days and
// contact_request_expiry_days.
export type ContactRequestPeriods = { repeatDays: number; declineDays: number; expiryDays: number };

export function contactRequestPeriods(settings: Readonly<Record<string, string>>): ContactRequestPeriods {
  return {
    repeatDays: Number(settings.contact_request_repeat_days),
    declineDays: Number(settings.contact_request_decline_days),
    expiryDays: Number(settings.contact_request_expiry_days),
  };
}

type SentRequestDates = { status: ContactRequestStatus; createdAt: string; respondedAt: string | null };

const DAY_MS = 86_400_000;

// When the organisation may send the worker a new request after this one (FR-Q3 AC3, AC5), as send_contact_request
// reads it: contact_request_decline_days after a decline, contact_request_repeat_days after any request was sent. Null
// once that time has passed, and for a request still waiting or accepted.
export function contactAgainFrom(request: SentRequestDates, periods: ContactRequestPeriods, now = Date.now()): string | null {
  if (request.status === "pending" || request.status === "accepted") return null;
  const ends = [Date.parse(request.createdAt) + periods.repeatDays * DAY_MS];
  if (request.status === "declined" && request.respondedAt) ends.push(Date.parse(request.respondedAt) + periods.declineDays * DAY_MS);
  const end = Math.max(...ends);
  return end > now ? new Date(end).toISOString() : null;
}

function askAgain(from: string | null, lang: Locale): string {
  const t = contactRequestPresentationMessages(lang);
  return from ? t.askAgainFrom(formatDate(from, lang)) : t.askAgainNow;
}

// What the dialog of Withdraw request says before the organisation confirms.
export function withdrawConfirmText(againFrom: string | null, lang: Locale): string {
  return contactRequestPresentationMessages(lang).withdrawConfirm(askAgain(againFrom, lang));
}

// What the organisation can do next with a request (NFR-U4), with the date from which it may ask the worker again.
export function sentNextStep(request: SentRequestDates, periods: ContactRequestPeriods, lang: Locale, now = Date.now()): string {
  const steps = contactRequestPresentationMessages(lang).sentNextSteps;
  const again = askAgain(contactAgainFrom(request, periods, now), lang);
  switch (request.status) {
    case "pending":
      return steps.pending;
    case "accepted":
      return steps.accepted;
    case "declined":
      return steps.declined(again);
    case "expired":
      return steps.expired(periods.expiryDays, again);
    case "withdrawn":
      return steps.withdrawn(again);
  }
}


export function isContactRequestStatus(value: unknown): value is ContactRequestStatus {
  return typeof value === "string" && (contactRequestStatuses as readonly string[]).includes(value);
}

// Why send_contact_request refused, in words for the dialog (FR-Q3 AC12); null for a failure the dialog cannot explain.
export function sendRefusalText(error: { message: string; details?: string | null }, lang: Locale): string | null {
  const t = contactRequestPresentationMessages(lang).refusals;
  if (error.message === "CHARA_CONFLICT") {
    if (error.details === "declined") return t.declinedRecently;
    if (error.details === "accepted") return t.alreadyAccepted;
    return t.sentRecently;
  }
  if (error.message === "CHARA_RATE_LIMITED") return error.details === "contact_requests_per_day" ? t.perDay : t.tooManyChanges;
  if (error.message === "CHARA_FORBIDDEN" && error.details === "direct_hiring_blocked") return t.directHiringBlocked;
  if (error.message === "CHARA_FORBIDDEN" && error.details === "licensed_partner_required") return t.licensedPartnerRequired;
  if (error.message === "CHARA_NOT_FOUND") return t.notVisible;
  if (error.message === "CHARA_JOB_NOT_OPEN") return t.jobNotOpen;
  if (error.message === "CHARA_FEATURE_NOT_IN_PLAN") return t.notInPlan;
  return null;
}
