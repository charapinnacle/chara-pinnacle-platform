import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/messaging-inbox.lt";
import ar from "#translations/network/messaging-inbox.ar";
import pl from "#translations/network/messaging-inbox.pl";
import cs from "#translations/network/messaging-inbox.cs";
import de from "#translations/network/messaging-inbox.de";

// The inbox of the candidate or of an organisation and the header of a conversation: titles, filters, empty states and
// the actions beside the conversation.
export const en = {
  messages: "Messages",
  conversation: "Conversation",
  workerDescription: "Your conversations with employers, latest message first.",
  organizationDescription: "The conversations of your organisation, latest message first. Every member reads and writes them.",
  filterLabel: "Filter by context",
  all: "All",
  filters: {
    application: "Applications",
    candidate_submission: "Submissions",
    requirement_invitation: "Invitations",
    partner_response: "Responses",
    contact_request: "Contact requests",
    inquiry: "Inquiries",
    partner_inquiry: "Partner inquiries",
  },
  emptyFilter: {
    application: "No conversations about applications",
    candidate_submission: "No conversations about submissions",
    requirement_invitation: "No conversations about invitations",
    partner_response: "No conversations about responses",
    contact_request: "No conversations about contact requests",
    inquiry: "No conversations about inquiries",
    partner_inquiry: "No conversations about partner inquiries",
  },
  noMore: "No more conversations",
  backToNewest: "Back to the newest conversations",
  showAll: "Show all conversations",
  noneYet: "No conversations yet",
  start: {
    worker:
      "A conversation starts when an employer writes to you about one of your applications or a submission you approved, or when you write to them from it.",
    employer:
      "A conversation starts when your team or the other side chooses Message on an application, an approved submission, an accepted invitation or a response.",
    partner:
      "A conversation starts when your team or the employer chooses Message on an invitation you accepted or a response you sent, or when a company sends an inquiry.",
  },
  older: "Older conversations",
  submitCandidate: "Submit candidate",
  reportFee: "Report a fee request",
};

export const messagingInboxMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./messaging-inbox.lt"),
  ar: () => import("./messaging-inbox.ar"),
  pl: () => import("./messaging-inbox.pl"),
  cs: () => import("./messaging-inbox.cs"),
  de: () => import("./messaging-inbox.de"),
});
