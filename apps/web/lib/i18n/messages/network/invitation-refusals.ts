import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/invitation-refusals.lt";
import ar from "#translations/network/invitation-refusals.ar";
import pl from "#translations/network/invitation-refusals.pl";
import cs from "#translations/network/invitation-refusals.cs";
import de from "#translations/network/invitation-refusals.de";

// The refusals of the invitation actions (FR-O1): who may act, the release, the plan and the daily cap, and an invitation
// that moved on meanwhile, named with its status. statusInSentence is the status as cannotWithdraw and cannotAnswer put it:
// inside the English sentence, after a label in the other languages.
export const en = {
  releaseOff: "Invitations cannot be changed at the moment.",
  suspended: "This organization is suspended, so its invitations cannot be changed.",
  notAllowed: "You are not allowed to change the invitations of this company.",
  notFound: "This invitation or requirement could not be found. Reload the page.",
  notOpen: "Partners can be invited to an open requirement only. Reload the page.",
  unavailable: "A partner you chose can no longer be invited, so nobody was invited. Reload the page and choose again.",
  tooMany: "Choose 1 to 25 different partners.",
  dailyCap: "Your company has sent the most partner invitations allowed in 24 hours, so nobody was invited. Try again tomorrow.",
  tooManyChanges: "Too many changes were made today. Try again tomorrow.",
  reason: "Write at most 500 characters, without special characters.",
  limitReached: "Your plan's limit of invitations for this requirement is reached.",
  cannotWithdraw: (status: string) => `This invitation is ${status} and can no longer be withdrawn. Reload the page.`,
  cannotAnswer: (status: string) => `This invitation is ${status} and can no longer be answered. Reload the page.`,
  statusInSentence: {
    employer: {
      invited: "invited",
      viewed: "invited (seen)",
      accepted: "accepted",
      declined: "declined",
      responded: "responded",
      withdrawn: "withdrawn",
      expired: "expired",
    },
    partner: {
      invited: "new",
      viewed: "not answered",
      accepted: "accepted",
      declined: "declined",
      responded: "responded",
      withdrawn: "withdrawn by the employer",
      expired: "expired",
    },
  },
};

export const invitationRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./invitation-refusals.lt"),
  ar: () => import("./invitation-refusals.ar"),
  pl: () => import("./invitation-refusals.pl"),
  cs: () => import("./invitation-refusals.cs"),
  de: () => import("./invitation-refusals.de"),
});
