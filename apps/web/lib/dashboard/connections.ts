import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardConnectionMessages } from "@/lib/i18n/messages/company/dashboard-connections";
import { dashboardWorkerMessages } from "@/lib/i18n/messages/company/dashboard-worker";
import type { UnreadMessages } from "@/lib/messaging/thread";

// The matching workers of a dashboard (FR-R5 AC5, AC6), null while Find Workers is off: a count, a count below the
// small-count threshold, or the reason the organisation cannot search. Never a card.
export type MatchingWorkers =
  | { kind: "count"; count: number }
  | { kind: "suppressed"; fewerThan: number }
  | { kind: "unavailable"; reason: MatchingWorkersReason };

const reasons = ["feature_not_in_plan", "not_listed", "profile_hidden", "organization_suspended"] as const;

export type MatchingWorkersReason = (typeof reasons)[number];

const count = z.number().int().nonnegative();

export const matchingWorkersColumns = {
  matching_workers: count.nullable(),
  matching_workers_suppressed: z.boolean(),
  matching_workers_fewer_than: count.nullable(),
  matching_workers_reason: z.enum(reasons).nullable(),
};

type MatchingWorkersRow = {
  matching_workers: number | null;
  matching_workers_suppressed: boolean;
  matching_workers_fewer_than: number | null;
  matching_workers_reason: MatchingWorkersReason | null;
};

export function parseMatchingWorkers(row: MatchingWorkersRow): MatchingWorkers | null {
  if (row.matching_workers_reason) return { kind: "unavailable", reason: row.matching_workers_reason };
  if (row.matching_workers_suppressed && row.matching_workers_fewer_than !== null) {
    return { kind: "suppressed", fewerThan: row.matching_workers_fewer_than };
  }
  return row.matching_workers === null ? null : { kind: "count", count: row.matching_workers };
}

export type MatchingAudience = "employer" | "partner";

// The sentence of the block (FR-R5 AC6): "40 workers who chose to be visible match your requirements".
export function matchingWorkersText(
  value: Exclude<MatchingWorkers, { kind: "unavailable" }>,
  audience: MatchingAudience,
  lang: Locale,
): string {
  const t = dashboardConnectionMessages(lang).matching;
  if (value.kind === "suppressed") return t.fewerThan[audience](value.fewerThan);
  return value.count === 0 ? t.none[audience] : t.count[audience](value.count);
}

// The unread messages of one organisation's conversations among the caller's counts (FR-P1 AC7).
export function organizationUnread(counts: readonly UnreadMessages[], organizationId: string): number {
  return counts.reduce((sum, item) => (item.organizationId === organizationId ? sum + item.unread : sum), 0);
}

// Requests addressed to a recruitment or staffing company that wait for its answer (FR-R4 AC6).
export type PartnerRequests = { total: number; inquiries: number };

// The employer's own inquiries and workforce requests (FR-P2 step Track).
export type EmployerRequests = { waiting: number; answered: number };

// The worker's contact requests for the Find Workers card (FR-Q1 AC10).
export type ContactRequestCounts = { pending: number; received: number };

export function contactRequestsText({ pending, received }: ContactRequestCounts, lang: Locale): string {
  const t = dashboardWorkerMessages(lang);
  if (received === 0) return t.noContactRequests;
  return pending > 0 ? t.contactRequestsWaiting(received, pending) : t.contactRequestsReceived(received);
}
