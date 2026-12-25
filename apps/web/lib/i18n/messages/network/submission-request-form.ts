import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-request-form.lt";
import ar from "#translations/network/submission-request-form.ar";
import pl from "#translations/network/submission-request-form.pl";
import cs from "#translations/network/submission-request-form.cs";
import de from "#translations/network/submission-request-form.de";

// The partner's form that asks a candidate's permission to be submitted for a requirement.
export const en = {
  notSent: "The request was not sent",
  sent: "Request sent",
  alreadyWaiting: "A request to this address was already waiting for the candidate's answer.",
  emailLabel: "Candidate's email address",
  emailHelp: (max: number) =>
    `The candidate receives the request at this address and answers it in their worker account. Up to ${formatCount(max, "en")} characters.`,
  noteLabel: "Note to the candidate (optional)",
  noteHelp: (counter: string) => `The candidate reads the note, and the employer too once the candidate approves. ${counter}.`,
  sending: "Sending",
  send: "Send request",
};

export const submissionRequestFormMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-request-form.lt"),
  ar: () => import("./submission-request-form.ar"),
  pl: () => import("./submission-request-form.pl"),
  cs: () => import("./submission-request-form.cs"),
  de: () => import("./submission-request-form.de"),
});
