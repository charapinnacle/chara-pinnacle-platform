import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/contact-requests-forms.lt";
import ar from "#translations/network/contact-requests-forms.ar";
import pl from "#translations/network/contact-requests-forms.pl";
import cs from "#translations/network/contact-requests-forms.cs";
import de from "#translations/network/contact-requests-forms.de";

// The dialogs of a contact request: Send contact request (an organisation), Accept or Decline (the worker), Withdraw
// request (the organisation); the errors of its message field, and the pages that replace the lists when they fail.
export const en = {
  cancel: "Cancel",
  answer: {
    accept: "Accept",
    acceptLabel: (organization: string) => `Accept the contact request from ${organization}`,
    decline: "Decline",
    declineLabel: (organization: string) => `Decline the contact request from ${organization}`,
    declineTitle: (organization: string) => `Decline the request from ${organization}?`,
    declineBody: (organization: string) =>
      `${organization} will see that you declined, without a reason, and cannot contact you again for 90 days. Nothing about you is shared.`,
    declineRequest: "Decline request",
    notAccepted: "The request was not accepted",
    notDeclined: "The request was not declined",
    accepted: (organization: string) => `You accepted the request from ${organization}`,
    declined: "Request declined",
  },
  send: {
    button: "Send contact request",
    buttonLabel: (card: string) => `Send contact request: ${card}`,
    title: "Send a contact request",
    failure: "The contact request was not sent",
    sentTitle: "Contact request sent",
    sentFull: "The worker decides whether to accept.",
    sentCard: "The worker decides whether to share their name with you.",
    introFull: "The worker sees your organisation's name and your message. If they accept, a conversation with them opens.",
    introCard:
      "The worker sees your organisation's name and your message. Their name is shared with you only if they accept, and documents only if they later apply or share them.",
    message: "Message to the worker",
    vacancy: "Invite to apply to a vacancy (optional)",
    noVacancy: "No vacancy",
    submit: "Send request",
  },
  withdraw: {
    button: "Withdraw request",
    buttonLabel: (card: string) => `Withdraw the contact request: ${card}`,
    title: "Withdraw the contact request?",
    failure: "The request was not withdrawn",
    withdrawn: "Contact request withdrawn",
  },
  validation: {
    messageRequired: "Write a short message to the worker.",
    messageTooLong: (max: number) => `A message has at most ${formatCount(max, "en")} characters.`,
    noControlCharacters: "Remove the special characters.",
  },
  loadErrors: {
    worker: "Your contact requests could not be loaded",
    organization: "The contact requests could not be loaded",
  },
};

export const contactRequestFormsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./contact-requests-forms.lt"),
  ar: () => import("./contact-requests-forms.ar"),
  pl: () => import("./contact-requests-forms.pl"),
  cs: () => import("./contact-requests-forms.cs"),
  de: () => import("./contact-requests-forms.de"),
});
