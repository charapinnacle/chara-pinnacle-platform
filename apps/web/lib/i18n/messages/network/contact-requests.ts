import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/contact-requests.lt";
import ar from "#translations/network/contact-requests.ar";
import pl from "#translations/network/contact-requests.pl";
import cs from "#translations/network/contact-requests.cs";
import de from "#translations/network/contact-requests.de";

// The pages of contact requests: the worker's received requests and the organisation's sent ones.
export const en = {
  title: "Contact requests",
  received: (date: string) => `Received <time>${date}</time>`,
  invitesToApply: (title: string) => `Invites you to apply to <link>${title}</link>`,
  report: "Report this request",
  reportFrom: (organization: string) => ` from ${organization}`,
  descriptionFull:
    "Companies that found your card in Find Workers ask to contact you. You show your full profile, so they see your name and documents, but not your contact details.",
  descriptionCard:
    "Companies that found your card in Find Workers ask to contact you. They do not see your name or contact details unless you accept.",
  emptyTitle: "No contact requests",
  emptyDescription: "When a company that found your card in Find Workers asks to contact you, the request appears here.",
  seeCard: "See your Find Workers card",
  waitingHeading: "Waiting for your answer",
  noneWaiting: "No request is waiting for your answer.",
  acceptingFull: (organization: string) => `Accepting opens a conversation with ${organization}. Your contact details stay private.`,
  acceptingCard: (organization: string) =>
    `Accepting shares your first and last name with ${organization} only and opens a conversation. Your documents stay private until you apply or share them.`,
  answerBy: (date: string) => `Answer by <time>${date}</time>.`,
  earlierHeading: "Earlier requests",
  openConversationWithCompany: (organization: string) => `Open the conversation with ${organization}`,
  orgDescription: "Requests your organisation sent to workers in Find Workers. A worker's name is shown only after they accept.",
  workerGone: "Worker no longer visible",
  sent: (date: string) => `Sent <time>${date}</time>`,
  sentByYou: (date: string) => `Sent <time>${date}</time> by you`,
  vacancy: (title: string) => `Vacancy: ${title}`,
  hiddenTitle: "Hidden by moderation.",
  hiddenBody: "The worker no longer sees this request and cannot answer it.",
  appeal: "See the reasons and how to appeal",
  closesOn: (date: string) => `The request closes on <time>${date}</time>.`,
  openConversationWithWorker: (worker: string) => `Open the conversation with ${worker}`,
  filterLabel: "Filter by status",
  filters: { all: "All", pending: "Waiting", accepted: "Accepted", declined: "Declined", expired: "No answer", withdrawn: "Withdrawn" },
  emptyFiltered: "No contact requests with this status",
  emptyOrgTitle: "No contact requests yet",
  emptyOrgDescription: "Send a contact request from a worker's card in Find Workers. The worker decides whether to share their name with you.",
  findWorkers: "Find workers",
  older: "Show older requests",
  newest: "Back to the newest",
};

export const contactRequestsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./contact-requests.lt"),
  ar: () => import("./contact-requests.ar"),
  pl: () => import("./contact-requests.pl"),
  cs: () => import("./contact-requests.cs"),
  de: () => import("./contact-requests.de"),
});
