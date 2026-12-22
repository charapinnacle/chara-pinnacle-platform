import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/contact-requests-presentation.lt";
import ar from "#translations/network/contact-requests-presentation.ar";
import pl from "#translations/network/contact-requests-presentation.pl";
import cs from "#translations/network/contact-requests-presentation.cs";
import de from "#translations/network/contact-requests-presentation.de";

// A contact request as either side reads it: its status, the next step, the text of Withdraw request, and why sending,
// answering or withdrawing one was refused.
export const en = {
  sentStatus: { pending: "Waiting for the worker", accepted: "Accepted", declined: "Declined", expired: "No answer", withdrawn: "Withdrawn" },
  receivedStatus: { pending: "Waiting for your answer", accepted: "Accepted", declined: "Declined", expired: "Expired", withdrawn: "Withdrawn by the company" },
  receivedNextSteps: {
    pending: "Accept to share your first and last name with this company and start a conversation, or decline.",
    accepted: "You shared your name with this company. Continue in the conversation.",
    declined: "You declined. This company cannot contact you again for 90 days.",
    expired: "You did not answer within 30 days, so the request closed. Nothing was shared.",
    withdrawn: "The company withdrew this request. Nothing was shared.",
  },
  sentNextSteps: {
    pending: "The worker decides whether to share their name with you. You can withdraw the request while it waits.",
    accepted: "The worker shared their name with you. Continue in the conversation.",
    declined: (again: string) => `The worker declined. ${again}`,
    expired: (days: number, again: string) => `The worker did not answer within ${formatCount(days, "en")} days. ${again}`,
    withdrawn: (again: string) => `You withdrew this request. ${again}`,
  },
  askAgainFrom: (date: string) => `Your organisation can send this worker a new request from ${date}.`,
  askAgainNow: "You can send a new request from Find Workers.",
  withdrawConfirm: (again: string) => `The worker can no longer answer it. This cannot be undone. ${again}`,
  refusals: {
    declinedRecently: "This worker declined a request from your organisation in the last 90 days.",
    alreadyAccepted: "This worker already accepted a request from your organisation. Continue in Messages.",
    sentRecently: "Your organisation already sent this worker a request in the last 30 days.",
    perDay: "Your organisation reached its contact requests for today. Try again tomorrow.",
    tooManyChanges: "Too many changes in a short time. Please try again later.",
    directHiringBlocked: "Direct hiring from this worker's country to the destination is not allowed, so a request cannot be sent.",
    licensedPartnerRequired:
      "Hiring from this worker's country to the destination needs a licensed recruitment partner, so your organisation cannot contact the worker directly.",
    notVisible: "This worker is no longer visible in Find Workers.",
    jobNotOpen: "The vacancy is no longer open. Choose another one or send the request without a vacancy.",
    notInPlan: "Find Workers is part of the paid plans.",
    findWorkersOff: "Find Workers is not available at the moment.",
    noLongerWaitingForYou: "This request is no longer waiting for your answer.",
    notAvailable: "This request is not available.",
    noLongerWaitingForWorker: "This request is no longer waiting for the worker.",
  },
};

export const contactRequestPresentationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./contact-requests-presentation.lt"),
  ar: () => import("./contact-requests-presentation.ar"),
  pl: () => import("./contact-requests-presentation.pl"),
  cs: () => import("./contact-requests-presentation.cs"),
  de: () => import("./contact-requests-presentation.de"),
});
