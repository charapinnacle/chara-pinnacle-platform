import { limitRefusalMessage } from "@/lib/billing/limits";
import type { Locale } from "@/lib/i18n/locale";
import { invitationRefusalMessages } from "@/lib/i18n/messages/network/invitation-refusals";
import { invitationStatuses, type InvitationStatus } from "@/lib/invitations/presentation";

type RefusalError = { code?: string; message: string; details?: string | null };

export const INVITATION_LIMIT_KEY = "partner_invitations_per_requirement";

// A refusal of invite_partners: the plan's limit for the requirement, which the page answers with the upgrade prompt
// (V13); a message (the daily cap applies whatever the plan, so it gets no upgrade prompt); or a fault the caller logs.
// No SQL text or detail of an unexpected error reaches the screen, and partner_unavailable never says which partner.
export type InviteRefusal = { kind: "limit" } | { kind: "message"; message: string } | { kind: "fault" };

function statusOf(detail: string | null | undefined): InvitationStatus | undefined {
  return invitationStatuses.find((status) => status === detail);
}

// The refusals every invitation function shares: who may act, the release, the organisation and the quota of audited
// writes.
function sharedRefusal(error: RefusalError, lang: Locale): { kind: "message"; message: string } | null {
  const t = invitationRefusalMessages(lang);
  if (error.message === "CHARA_FORBIDDEN") {
    if (error.details === "release_off") return { kind: "message", message: t.releaseOff };
    if (error.details === "organization_suspended") return { kind: "message", message: t.suspended };
    return { kind: "message", message: t.notAllowed };
  }
  if (error.code === "42501") return { kind: "message", message: t.notAllowed };
  if (error.message === "CHARA_NOT_FOUND" || error.code === "P0002") return { kind: "message", message: t.notFound };
  if (error.message === "CHARA_RATE_LIMITED") return { kind: "message", message: t.tooManyChanges };
  return null;
}

export function inviteRefusal(error: RefusalError, lang: Locale): InviteRefusal {
  const t = invitationRefusalMessages(lang);
  if (error.message === "CHARA_LIMIT_REACHED") {
    return error.details === INVITATION_LIMIT_KEY ? { kind: "limit" } : { kind: "message", message: limitRefusalMessage(error.details, "employer", lang) };
  }
  if (error.message === "CHARA_RATE_LIMITED" && error.details === "partner_invitations_per_day") {
    return { kind: "message", message: t.dailyCap };
  }
  if (error.message === "CHARA_INVALID_INPUT") {
    if (error.details === "partner_unavailable") return { kind: "message", message: t.unavailable };
    if (error.details === "p_partners") return { kind: "message", message: t.tooMany };
    return { kind: "fault" };
  }
  if (error.message === "CHARA_INVALID_STATE") return { kind: "message", message: t.notOpen };
  return sharedRefusal(error, lang) ?? { kind: "fault" };
}

// A refusal of withdraw_invitation: an invitation that was answered, withdrawn or expired meanwhile names its status.
export function withdrawRefusal(error: RefusalError, lang: Locale): { kind: "message"; message: string } | { kind: "fault" } {
  if (error.message === "CHARA_INVALID_STATE") {
    const t = invitationRefusalMessages(lang);
    const status = statusOf(error.details);
    return { kind: "message", message: status ? t.cannotWithdraw(t.statusInSentence.employer[status]) : t.notFound };
  }
  return sharedRefusal(error, lang) ?? { kind: "fault" };
}

// A refusal of answer_invitation: the reason (a field of the form), an invitation that is no longer open to an answer
// with its status, or a shared refusal.
export function answerRefusal(
  error: RefusalError,
  lang: Locale,
): { kind: "field"; message: string } | { kind: "message"; message: string } | { kind: "fault" } {
  const t = invitationRefusalMessages(lang);
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "p_reason") return { kind: "field", message: t.reason };
  if (error.message === "CHARA_INVALID_STATE") {
    const status = statusOf(error.details);
    return { kind: "message", message: status ? t.cannotAnswer(t.statusInSentence.partner[status]) : t.notFound };
  }
  return sharedRefusal(error, lang) ?? { kind: "fault" };
}
