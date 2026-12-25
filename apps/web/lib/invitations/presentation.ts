import type { Database } from "@chara-pinnacle/db-types";
import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { inviteMessages } from "@/lib/i18n/messages/network/invitation-invite";
import { invitationStatusMessages } from "@/lib/i18n/messages/network/invitation-status";
import type { StatusTone } from "@/lib/status-tone";

export type InvitationStatus = Database["public"]["Enums"]["invitation_status"];

export const invitationStatuses = [
  "invited",
  "viewed",
  "accepted",
  "declined",
  "responded",
  "withdrawn",
  "expired",
] as const satisfies readonly InvitationStatus[];

export const invitationTones: Record<InvitationStatus, StatusTone> = {
  invited: "info",
  viewed: "info",
  accepted: "success",
  declined: "neutral",
  responded: "success",
  withdrawn: "neutral",
  expired: "neutral",
};

// The moves of withdraw_invitation and answer_invitation, and the states in which get_invitation returns every field.
export function canWithdraw(status: InvitationStatus): boolean {
  return status === "invited" || status === "viewed" || status === "accepted";
}

export function canAnswer(status: InvitationStatus): boolean {
  return status === "invited" || status === "viewed";
}

export function isFullInvitation(status: InvitationStatus): boolean {
  return status === "invited" || status === "viewed" || status === "accepted" || status === "responded";
}

// The allowance of one requirement (requirement_invitation_usage): limit is null when the plan has none, applies whether
// it is enforced for the employer.
export type InvitationUsage = { used: number; limit: number | null; applies: boolean; planName: string | null };

// "5 of 10 invitations used" (FR-O1 AC9, AC12); without a limit that applies, the number sent.
export function invitationUsageText({ used, limit, applies }: InvitationUsage, lang: Locale): string {
  const t = inviteMessages(lang);
  return applies && limit !== null ? t.usageUsed(used, limit) : t.usageSent(used);
}

export function atInvitationLimit({ used, limit, applies }: InvitationUsage): boolean {
  return applies && limit !== null && used >= limit;
}

export function selectedText(count: number, lang: Locale): string {
  return inviteMessages(lang).selected(count);
}

// One partner of a call of invite_partners as the page shows it.
export type InviteOutcome = { partnerId: string; name: string; status: InvitationStatus; alreadyInvited: boolean };

// The confirmation after inviting (FR-O1 AC12): the partners invited now, and each partner that already had an
// invitation with its real status, never "Invited" for one that was withdrawn, declined or expired (V41 note).
export function inviteConfirmation(outcomes: readonly InviteOutcome[], lang: Locale): { sent: string | null; already: string[] } {
  const t = inviteMessages(lang);
  const labels = invitationStatusMessages(lang).employer;
  const sent = outcomes.filter((outcome) => !outcome.alreadyInvited).map((outcome) => outcome.name);
  return {
    sent: sent.length === 0 ? null : t.sentTo(sent.length, new Intl.ListFormat(intlLocale(lang), { type: "conjunction" }).format(sent)),
    already: outcomes.filter((outcome) => outcome.alreadyInvited).map((outcome) => t.alreadyInvited(outcome.name, labels[outcome.status])),
  };
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export type InboxParams = { status: InvitationStatus | null; cursor: string | null };

// The status filter and the page of the partner's inbox from its address; a value that does not parse is left out.
export function parseInboxParams(raw: Record<string, string | string[] | undefined>): InboxParams {
  const status = invitationStatuses.find((value) => value === raw.status) ?? null;
  const cursor = typeof raw.cursor === "string" && UUID.test(raw.cursor) ? raw.cursor : null;
  return { status, cursor };
}

export function inboxQuery({ status, cursor }: InboxParams): string {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (cursor) params.set("cursor", cursor);
  return params.toString();
}

// The confirmation of one partner invited from its profile or the saved partners (FR-O1 AC12, NFR-U4).
export function inviteSentText(partner: string, employer: string, requirement: string | undefined, lang: Locale): string {
  const t = inviteMessages(lang);
  return requirement ? t.sentFor(partner, employer, requirement) : t.sentBy(partner, employer);
}
