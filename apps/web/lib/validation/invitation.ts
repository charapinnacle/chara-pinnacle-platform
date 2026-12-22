import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { invitationAnswerMessages } from "@/lib/i18n/messages/network/invitation-answer";
import { inviteMessages } from "@/lib/i18n/messages/network/invitation-invite";

// The partners one call of invite_partners takes at most (the database refuses more with CHARA_INVALID_INPUT p_partners).
export const INVITE_BATCH_MAX = 25;

export const DECLINE_REASON_MAX = 500;

// The rule of answer_invitation for a decline reason: trimmed, up to 500 characters, no control characters except line
// breaks and tabs; empty is none.
const CONTROL_CHARACTERS = /[\u0001-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

export const declineFormSchemaIn = byLang((lang) => {
  const t = invitationAnswerMessages(lang).errors;
  return z.object({
    reason: z
      .string()
      .trim()
      .max(DECLINE_REASON_MAX, t.atMost(DECLINE_REASON_MAX))
      .refine((value) => !CONTROL_CHARACTERS.test(value), t.specialCharacters),
  });
});

// English, for lib/validation/invitation-input.ts, whose action answers a refused reason with its own message.
export const declineFormSchema = declineFormSchemaIn("en");

export type DeclineFormInput = z.input<typeof declineFormSchema>;
export type DeclineFormOutput = z.output<typeof declineFormSchema>;

// Invite one partner from its profile or the saved partners: the open requirement it is invited to.
export const inviteToRequirementSchema = byLang((lang) =>
  z.object({
    requirement: z.string().min(1, inviteMessages(lang).errors.chooseRequirement),
  }),
);

export type InviteToRequirementInput = z.input<ReturnType<typeof inviteToRequirementSchema>>;

// Invite the partners selected on the suggestions page (FR-M3 AC7).
export const inviteSelectionSchema = byLang((lang) => {
  const t = inviteMessages(lang).errors;
  return z.object({
    partners: z.array(z.string()).min(1, t.selectAtLeastOne).max(INVITE_BATCH_MAX, t.selectAtMost(INVITE_BATCH_MAX)),
  });
});

export type InviteSelectionInput = z.input<ReturnType<typeof inviteSelectionSchema>>;
