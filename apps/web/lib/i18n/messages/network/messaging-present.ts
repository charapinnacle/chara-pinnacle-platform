import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/messaging-present.lt";
import ar from "#translations/network/messaging-present.ar";
import pl from "#translations/network/messaging-present.pl";
import cs from "#translations/network/messaging-present.cs";
import de from "#translations/network/messaging-present.de";

// How a conversation is named in the inbox and its header: its context, the link to the context's page, why nobody can
// send in it, and how the thread names a sender.
export const en = {
  contexts: {
    application: "Application",
    candidate_submission: "Submission",
    requirement_invitation: "Invitation",
    partner_response: "Response",
    contact_request: "Contact request",
    inquiry: "Inquiry",
    partner_inquiry: "Partner inquiry",
  },
  contextLinks: {
    application: "Open the application",
    candidate_submission: "Open the submission",
    requirement_invitation: "Open the requirement",
    partner_response: "Open the response",
    contact_request: "Open the contact request",
    inquiry: "Open the inquiry",
    partner_inquiry: "Open the inquiry",
  },
  openInvitation: "Open the invitation",
  readOnly: {
    closedTitle: "This conversation is closed for new messages",
    blockedByMeTitle: "You blocked this conversation",
    blockedByMeNext: "Neither side can send messages until you unblock it. The history stays here.",
    blockedNext: "A participant closed it. You can still read the history.",
    suspendedTitle: "No new messages while an organisation in this conversation is suspended",
    suspendedNext: "Messages can be sent again once the organisation is reinstated. The history stays here.",
    workerClosedNext: "You withdrew from this or closed your account. Apply again to talk to the employer. The history stays here.",
    organizationClosedNext: "The candidate withdrew or closed their account. You can still read the history.",
  },
  you: "You",
  deletedUser: "Deleted user",
  formerMember: "Former member",
};

export const messagingPresentMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./messaging-present.lt"),
  ar: () => import("./messaging-present.ar"),
  pl: () => import("./messaging-present.pl"),
  cs: () => import("./messaging-present.cs"),
  de: () => import("./messaging-present.de"),
});
