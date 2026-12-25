import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import type { Locale } from "@/lib/i18n/locale";
import { messagingValidationMessages } from "@/lib/i18n/messages/network/messaging-validation";
import { characters } from "@/lib/utils";
import { CONTROL_CHARACTER, LINE_BREAKS_AND_TABS } from "@/lib/validation/job";
import { slugSchema } from "@/lib/validation/team";

export type ConversationContext = Database["public"]["Enums"]["conversation_context"];

// The bound of the check on messages.body; the setting message_body_max_chars may only lower it (V63).
const MESSAGE_MAX_CHARS = 4_000;

// The rule of send_message: CR LF taken as a line feed, trimmed, 1 to max characters, no control character but line feed
// and tab, with its messages in lang. The database stays the authority.
export function messageSchema(max: number, lang: Locale) {
  const t = messagingValidationMessages(lang);
  return z.object({
    body: z
      .string()
      .transform((value) => value.replace(/\r\n?/g, "\n").trim())
      .refine((value) => value.length > 0, { error: t.required })
      .refine((value) => characters(value) <= max, { error: t.tooLong(max) })
      .refine((value) => !CONTROL_CHARACTER.test(value.replace(LINE_BREAKS_AND_TABS, "")), { error: t.noControlCharacters }),
  });
}

export type MessageInput = z.input<ReturnType<typeof messageSchema>>;

// The first max characters of value, as the database counts them: the composer takes no character past the limit.
export function clampCharacters(value: string, max: number): string {
  return characters(value) <= max ? value : Array.from(value).slice(0, max).join("");
}

// message_body_max_chars as the public settings answer it, within the check's bound; anything else is the bound.
export function parseMessageMaxChars(value: string | undefined): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1 && parsed <= MESSAGE_MAX_CHARS ? parsed : MESSAGE_MAX_CHARS;
}

// The contexts the pages open conversations for (V63, decision 5.1, contact requests since V70) and filter them by, with
// the inquiries of V71 and the partner inquiries of D91, whose conversations only send_inquiry and send_partner_inquiry
// open.
const openContexts = ["application", "candidate_submission", "requirement_invitation", "partner_response", "contact_request"] as const;
const pageContexts = [...openContexts, "inquiry", "partner_inquiry"] as const;

export type PageContext = (typeof pageContexts)[number];

export const openConversationSchema = z.object({
  contextType: z.enum(openContexts),
  contextId: z.uuid(),
  slug: slugSchema.nullable(),
});

// The context filter of the inbox, from the address; anything else lists every conversation.
export function parseInboxFilter(value: unknown): PageContext | null {
  return pageContexts.find((context) => context === value) ?? null;
}
