"use server";

import { redirect } from "next/navigation";
import * as z from "zod";
import { limitRefusalMessage, type OrganizationType, type UsagePrompt } from "@/lib/billing/limits";
import type { ConversationConnection } from "@/lib/connections/typed-messages";
import { listConversationConnections } from "@/lib/dal/connection-actions";
import { getConversation, getUnreadMessageCounts, listMessages } from "@/lib/dal/messaging";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { getPublicSettings } from "@/lib/dal/settings";
import { getUsagePrompts } from "@/lib/dal/usage";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { messagingRefusalMessages } from "@/lib/i18n/messages/network/messaging-refusals";
import { requestLang } from "@/lib/i18n/server";
import type { MessageItem, UnreadMessages } from "@/lib/messaging/thread";
import { conversationPath, mfaPath } from "@/lib/routes";
import { safeNextPath } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/server";
import { messageSchema, openConversationSchema, parseMessageMaxChars, type MessageInput } from "@/lib/validation/messaging";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

const idSchema = z.uuid();

// The newest page of a thread, asked by the open thread after a Realtime signal and while it polls; null when it cannot be
// read (not a participant, the release off, a failed request), and the thread keeps what it shows.
export async function fetchLatestMessages(conversationId: string): Promise<MessageItem[] | null> {
  const id = idSchema.safeParse(conversationId);
  if (!id.success) return null;
  try {
    return await listMessages(id.data);
  } catch {
    return null;
  }
}

// The connections of a thread's typed messages, asked with its newest page, so a card follows its status (an inquiry the
// partner answered, a request declined) while the thread is open; null when they cannot be read.
export async function fetchConversationConnections(conversationId: string): Promise<Record<string, ConversationConnection> | null> {
  const id = idSchema.safeParse(conversationId);
  if (!id.success) return null;
  try {
    return await listConversationConnections(id.data, await requestLang());
  } catch {
    return null;
  }
}

// The page of a thread before the message `before`, asked by "Show earlier messages"; null when it cannot be read.
export async function fetchEarlierMessages(conversationId: string, before: { at: string; id: string }): Promise<MessageItem[] | null> {
  const id = idSchema.safeParse(conversationId);
  const beforeId = idSchema.safeParse(before.id);
  const beforeAt = z.iso.datetime({ offset: true }).safeParse(before.at);
  if (!id.success || !beforeId.success || !beforeAt.success) return null;
  try {
    return await listMessages(id.data, { at: beforeAt.data, id: beforeId.data });
  } catch {
    return null;
  }
}

// The unread counts behind the messages badge, asked after a signal and while the badge polls; null when they cannot be read.
export async function fetchUnreadMessageCounts(): Promise<UnreadMessages[] | null> {
  try {
    return await getUnreadMessageCounts();
  } catch {
    return null;
  }
}

// limitReached is the upgrade prompt after a refusal at the organisation's monthly limit (FR-P3 AC4).
export type SendMessageResult = { errors?: FieldErrors; message?: string; done?: true; closed?: true; limitReached?: UsagePrompt };

const MESSAGE_LIMIT_KEY = "messages_per_month";

const organizationTypeSchema = z.enum(["employer", "recruitment_company", "staffing_company"]);

function sendRefusals(lang: Locale): Record<string, SendMessageResult> {
  const { releaseOff, send } = messagingRefusalMessages(lang);
  return {
    "CHARA_FORBIDDEN:context_closed": { message: send.closed, closed: true },
    "CHARA_FORBIDDEN:org_suspended": { message: send.orgSuspended, closed: true },
    "CHARA_FORBIDDEN:blocked": { message: send.closed, closed: true },
    "CHARA_FORBIDDEN:release_off": { message: releaseOff },
    "CHARA_FORBIDDEN:aal2_required": { message: send.aal2Required },
    "CHARA_FORBIDDEN:": { message: send.forbidden },
    "CHARA_RATE_LIMITED:": { message: send.rateLimited },
  };
}

// The upgrade prompt of the organisation of the caller's side, read after the refusal; the limit in words when it cannot
// be read. organizationType only words the prompt: the organisation is the one get_conversation names.
async function messageLimitResult(conversationId: string, organizationType: OrganizationType, lang: Locale): Promise<SendMessageResult> {
  const fallback = { message: limitRefusalMessage(MESSAGE_LIMIT_KEY, organizationType, lang) };
  const conversation = await getConversation(conversationId).catch(() => null);
  if (!conversation?.organizationId) return fallback;
  const prompts = await getUsagePrompts(conversation.organizationId, organizationType, [MESSAGE_LIMIT_KEY], lang).catch(() => null);
  const prompt = prompts?.[MESSAGE_LIMIT_KEY];
  return prompt ? { limitReached: prompt } : fallback;
}

// Sends a plain-text message (FR-P1 AC3, AC9; SOP P2-26 step Send; NFR-S10). The form's rule is checked again here and the
// database stays the authority: the participant, the length setting, the text rules, whether the context still allows
// contact, a block, the throttle and the organisation's monthly limit (FR-P3), whose refusal comes back as the upgrade
// prompt. The body is never logged.
export async function sendMessage(
  conversationId: string,
  input: MessageInput,
  organizationType?: OrganizationType,
): Promise<SendMessageResult> {
  const lang = await requestLang();
  const t = messagingRefusalMessages(lang);
  const id = idSchema.safeParse(conversationId);
  if (!id.success) return { message: errorMessages(lang).genericFailure };
  const settings = await getPublicSettings();
  const parsed = messageSchema(parseMessageMaxChars(settings.message_body_max_chars), lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (settings.release_messaging !== "true") return { message: t.releaseOff };
  await requireUser(lang);

  const { error } = await (await createClient()).rpc("send_message", { p_conversation: id.data, p_body: parsed.data.body });
  if (!error) return { done: true };
  if (error.message === "CHARA_INVALID_INPUT") return { errors: { body: t.send.invalid } };
  if (error.message === "CHARA_LIMIT_REACHED") {
    return messageLimitResult(id.data, organizationTypeSchema.catch("employer").parse(organizationType), lang);
  }
  const known = sendRefusals(lang)[`${error.message}:${error.details ?? ""}`];
  return known ?? { message: faultMessage(logFault("Sending a message", error), lang) };
}

// Marks the thread read for the caller up to now (FR-P1 AC7, SOP step Read). A failure leaves it unread and says nothing:
// the next open, or the next message shown, marks it again.
export async function markConversationRead(conversationId: string): Promise<boolean> {
  const id = idSchema.safeParse(conversationId);
  if (!id.success) return false;
  const { error } = await (await createClient()).rpc("mark_conversation_read", { p_conversation: id.data });
  return !error;
}

export type OpenConversationResult = { message?: string };

function openRefusals(lang: Locale): Record<string, string> {
  const { releaseOff, open } = messagingRefusalMessages(lang);
  return {
    "CHARA_FORBIDDEN:context_closed": open.closed,
    "CHARA_FORBIDDEN:org_suspended": open.orgSuspended,
    "CHARA_FORBIDDEN:release_off": releaseOff,
    "CHARA_FORBIDDEN:": open.forbidden,
  };
}

// The "Message" button of a context page (SOP P2-26 step Open): opens the one conversation of the context, or answers the
// one already open, and goes to it, in the organisation slug or as the candidate. returnTo is the page of the button, where
// an owner or admin comes back after confirming two-step verification.
export async function openConversation(
  input: { contextType: string; contextId: string; slug: string | null },
  returnTo: string,
): Promise<OpenConversationResult> {
  const lang = await requestLang();
  const parsed = openConversationSchema.safeParse(input);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const { contextType, contextId, slug } = parsed.data;
  if (!(await isReleased("release_messaging"))) return { message: messagingRefusalMessages(lang).releaseOff };
  await requireUser(lang);

  const { data, error } = await (await createClient()).rpc("open_conversation", { p_context_type: contextType, p_context_id: contextId });
  if (error) {
    if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") redirect(mfaPath(lang, safeNextPath(returnTo)));
    return {
      message: openRefusals(lang)[`${error.message}:${error.details ?? ""}`] ?? faultMessage(logFault("Opening a conversation", error), lang),
    };
  }
  redirect(conversationPath(lang, slug, data));
}

export type BlockResult = { message?: string; done?: true };

function blockRefusals(lang: Locale): Record<string, string> {
  const { releaseOff, block } = messagingRefusalMessages(lang);
  return {
    "CHARA_INVALID_STATE:blocked": block.alreadyClosed,
    "CHARA_INVALID_STATE:not_blocked": block.notBlocked,
    "CHARA_FORBIDDEN:release_off": releaseOff,
    "CHARA_FORBIDDEN:": block.onlyBlocker,
    "CHARA_RATE_LIMITED:": block.rateLimited,
  };
}

// Blocks the conversation for both sides, or lifts the caller's own block (FR-P3 AC8, SOP P2-28 step Block). The other side
// is not told who blocked it. returnTo is the conversation, where an owner or admin comes back after confirming two-step
// verification.
export async function setConversationBlocked(conversationId: string, blocked: boolean, returnTo: string): Promise<BlockResult> {
  const lang = await requestLang();
  const id = idSchema.safeParse(conversationId);
  if (!id.success) return { message: errorMessages(lang).genericFailure };
  if (!(await isReleased("release_messaging"))) return { message: messagingRefusalMessages(lang).releaseOff };
  await requireUser(lang);

  const { error } = await (await createClient()).rpc(blocked ? "block_conversation" : "unblock_conversation", { p_conversation: id.data });
  if (!error) return { done: true };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") redirect(mfaPath(lang, safeNextPath(returnTo)));
  return {
    message:
      blockRefusals(lang)[`${error.message}:${error.details ?? ""}`] ??
      faultMessage(logFault(blocked ? "Blocking a conversation" : "Unblocking a conversation", error), lang),
  };
}
