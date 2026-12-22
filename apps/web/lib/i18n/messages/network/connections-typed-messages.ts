import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/connections-typed-messages.lt";
import ar from "#translations/network/connections-typed-messages.ar";
import pl from "#translations/network/connections-typed-messages.pl";
import cs from "#translations/network/connections-typed-messages.cs";
import de from "#translations/network/connections-typed-messages.de";

// The card of a typed message in a conversation: the kind, the status chip, what it is about and the reader's next
// action (Apply, or Decline confirmed first).
export const en = {
  kinds: {
    inquiry: "Inquiry",
    request_workforce: "Workforce request",
    invite_to_job: "Invitation to apply",
    submit_candidate: "Candidate submission",
  },
  chips: {
    notAppliedYet: "Not applied yet",
    waiting: "Waiting for an answer",
    answered: "Answered",
    declined: "Declined",
    applied: "Applied",
    responded: "Responded",
    accepted: "Accepted",
  },
  declineLabels: {
    inquiry: "Decline the inquiry",
    request_workforce: "Decline the workforce request",
    invite_to_job: "Decline the invitation to apply",
    submit_candidate: "Decline the candidate submission",
  },
  declineConsequences: {
    inquiry: "The company that sent the inquiry reads Declined, without a reason. This cannot be undone.",
    request_workforce:
      "The employer reads Declined, without a reason, and your invitation to its requirement is declined too. This cannot be undone.",
    invite_to_job: "The company reads Declined, without a reason. This cannot be undone.",
    submit_candidate: "The partner reads Declined, without a reason. This cannot be undone.",
  },
  noLongerOpen: "This vacancy is no longer accepting applications",
  thisVacancy: "this vacancy",
  applyTo: (vacancy: string) => `Apply to <vacancy>${vacancy}</vacancy>`,
  from: (date: string) => `From ${date}`,
  confirmTitle: (label: string) => `${label}?`,
  cancel: "Cancel",
  decline: "Decline",
  declined: "Declined",
  declineFailure: "The answer was not saved",
};

export const typedMessageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./connections-typed-messages.lt"),
  ar: () => import("./connections-typed-messages.ar"),
  pl: () => import("./connections-typed-messages.pl"),
  cs: () => import("./connections-typed-messages.cs"),
  de: () => import("./connections-typed-messages.de"),
});
