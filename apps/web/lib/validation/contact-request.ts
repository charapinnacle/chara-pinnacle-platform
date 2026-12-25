import * as z from "zod";
import { CONTACT_MESSAGE_MAX } from "@/lib/contact-requests/presentation";
import { byLang } from "@/lib/i18n/messages";
import { contactRequestFormsMessages } from "@/lib/i18n/messages/network/contact-requests-forms";
import { characters } from "@/lib/utils";
import { CONTROL_CHARACTER, LINE_BREAKS_AND_TABS } from "@/lib/validation/job";

// The rule of send_contact_request (FR-Q3 AC2): CR LF taken as a line feed, trimmed, 1 to 1,000 characters, no control
// character but line feed and tab; the vacancy is optional. The database stays the authority.
export const contactRequestFormSchema = byLang((lang) => {
  const t = contactRequestFormsMessages(lang).validation;
  return z.object({
    message: z
      .string()
      .transform((value) => value.replace(/\r\n?/g, "\n").trim())
      .refine((value) => value.length > 0, { error: t.messageRequired })
      .refine((value) => characters(value) <= CONTACT_MESSAGE_MAX, { error: t.messageTooLong(CONTACT_MESSAGE_MAX) })
      .refine((value) => !CONTROL_CHARACTER.test(value.replace(LINE_BREAKS_AND_TABS, "")), { error: t.noControlCharacters }),
    jobId: z.union([z.literal(""), z.uuid()]),
  });
});

export type ContactRequestFormInput = z.input<ReturnType<typeof contactRequestFormSchema>>;
export type ContactRequestFormOutput = z.output<ReturnType<typeof contactRequestFormSchema>>;

export const contactDecisionSchema = z.enum(["accept", "decline"]);
export type ContactDecision = z.infer<typeof contactDecisionSchema>;
