import type { Database } from "@chara-pinnacle/db-types";
import { defaultLocale, type Locale } from "@/lib/i18n/locale";
import { jobLifecycleMessages } from "@/lib/i18n/messages/public/jobs-lifecycle";

type JobStatus = Database["public"]["Enums"]["job_status"];

export type StatusAction = {
  to: Exclude<JobStatus, "draft">;
  label: string;
  done: string;
  confirm?: { title: string; body: string; button: string };
};

// The changes the database guard allows an owner or admin, with their texts in the language of the page; the guard is the
// authority, this only decides what to offer. statusActions holds the English texts.
export function jobStatusActions(lang: string): Record<JobStatus, StatusAction[]> {
  const t = jobLifecycleMessages(lang);
  const publish: StatusAction = { to: "open", ...t.publish };
  const reopen: StatusAction = { to: "open", ...t.reopen };
  const pause: StatusAction = { to: "paused", ...t.pause };
  const close: StatusAction = { to: "closed", ...t.close };
  const fill: StatusAction = { to: "filled", ...t.fill };
  return {
    draft: [publish],
    open: [pause, close, fill],
    paused: [reopen, close, fill],
    closed: [reopen],
    filled: [],
  };
}

export const statusActions = jobStatusActions(defaultLocale);

// FR-C2: a Filled vacancy is final, its text included; the trigger jobs_guard_filled is the authority.
export function isEditable(status: JobStatus): boolean {
  return status !== "filled";
}

const STALE_AFTER_DAYS = 90;
const DAY_MS = 86_400_000;

export function staleOpenText(lang: string): string {
  return jobLifecycleMessages(lang).staleOpen(STALE_AFTER_DAYS);
}


// Only an Open vacancy goes stale, counted from its last change of status; the flag is shown, nothing is sent.
export function isStaleOpen(status: JobStatus, statusChangedAt: string, now: Date): boolean {
  return status === "open" && now.getTime() - new Date(statusChangedAt).getTime() > STALE_AFTER_DAYS * DAY_MS;
}

// allowanceUsed: the free plan's vacancies are all published, so pausing or closing one makes no room for a new one.
export type LimitPrompt = { planName: string; limit: number; used: number; allowanceUsed?: true };

// The prompt of the close and fill dialogs when applications still wait for a decision (FR-C2): closing or filling does
// not change their stage, so the employer is pointed to them before confirming.
export function inProgressText(count: number, lang: Locale): string {
  return jobLifecycleMessages(lang).inProgress(count);
}

// The city '-' of a draft copied from an anonymous job order (V39): the database refuses it on an open vacancy, so the
// employer enters the city the vacancy shows before publishing it.
export const CITY_PLACEHOLDER = "-";

export function cityBeforePublishing(lang: string): string {
  return jobLifecycleMessages(lang).cityBeforePublishing;
}

export function cityOfVacancy(lang: string): string {
  return jobLifecycleMessages(lang).cityOfVacancy;
}

