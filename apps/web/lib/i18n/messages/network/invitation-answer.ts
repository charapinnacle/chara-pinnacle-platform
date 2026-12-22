import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/invitation-answer.lt";
import ar from "#translations/network/invitation-answer.ar";
import pl from "#translations/network/invitation-answer.pl";
import cs from "#translations/network/invitation-answer.cs";
import de from "#translations/network/invitation-answer.de";

// The partner's answer to an invitation (FR-O1 step Answer, AC8): accept, or decline with an optional reason the employer
// reads, each confirmed in a dialog, and the errors of the reason.
export const en = {
  yourAnswer: "Your answer",
  seesAnswer: (employer: string) => `${employer} sees whether your company accepts or declines. An answer cannot be changed.`,
  accept: "Accept",
  decline: "Decline",
  acceptTitle: "Accept this invitation?",
  declineTitle: "Decline this invitation?",
  notAccepted: "The invitation was not accepted",
  acceptFinal: (employer: string) =>
    `This is final: ${employer} sees that your company accepted, and the invitation can no longer be declined. You then write your response to the requirement.`,
  cancel: "Cancel",
  accepting: "Accepting",
  acceptInvitation: "Accept invitation",
  accepted: "You accepted the invitation",
  notDeclined: "The invitation was not declined",
  declined: "You declined the invitation",
  declineFinal: "This is final: your company can no longer respond to this requirement through the invitation.",
  reasonLabel: "Reason (optional)",
  reasonDescription: (employer: string, count: string) => `${employer} reads the reason. ${count}.`,
  declineInvitation: "Decline invitation",
  errors: {
    atMost: (max: number) => `Write at most ${max} characters.`,
    specialCharacters: "Remove the special characters from the reason.",
  },
};

export const invitationAnswerMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./invitation-answer.lt"),
  ar: () => import("./invitation-answer.ar"),
  pl: () => import("./invitation-answer.pl"),
  cs: () => import("./invitation-answer.cs"),
  de: () => import("./invitation-answer.de"),
});
