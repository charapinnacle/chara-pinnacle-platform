import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/response-view.lt";
import ar from "#translations/network/response-view.ar";
import pl from "#translations/network/response-view.pl";
import cs from "#translations/network/response-view.cs";
import de from "#translations/network/response-view.de";

// A response as each side reads it: the proposal, its versions, the side-by-side comparison, the employer's list of the
// responses to a requirement, the way to them from the requirement, and the partner's list of its responses.
export const en = {
  proposal: "The proposal",
  workersOffered: "Workers offered",
  offeredOfNeeded: (offered: number, needed: number) =>
    `${formatCount(offered, "en")} ${plural("en", offered, { one: "worker", other: "workers" })} of ${formatCount(needed, "en")} ${plural("en", needed, { one: "worker", other: "workers" })} needed`,
  availableFrom: "Available from",
  feeModel: "Fee model",
  timeline: "Timeline",
  experience: "Relevant experience",
  notes: "Notes",
  history: "History",
  historyNotLoaded: "The history could not be loaded. Reload the page to try again.",
  versions: "Versions",
  versionOn: (version: number, date: string) => `Version ${formatCount(version, "en")} · <time>${date}</time>`,
  asSent: "The response as it was sent.",
  noFieldChanged: "No field changed.",
  changedTo: "changed to",
  compared: "Responses compared side by side",
  status: "Status",
  earliestStart: "Earliest start",
  servedCountries: "Served countries",
  responseDate: "Response date",
  documents: "Supporting documents",
  notLoaded: "Could not be loaded",
  noteToPartner: "Note to the partner",
  none: "None",
  decision: "Decision",
  readResponse: (partner: string) => `Read the response<sr> of ${partner}</sr>`,
  invited: "Invited partner",
  marketplace: "From the job order marketplace",
  responses: "Responses",
  intro: "Read each partner's proposal, its documents and its history, and compare them side by side.",
  soFar: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "response", other: "responses" })} so far.`,
  changedSince: (count: number) =>
    `${formatCount(count, "en")} ${plural("en", count, { one: "response changed since you last opened it.", other: "responses changed since you last opened them." })}`,
  selectedPartners: (count: number, names: string) => `${plural("en", count, { one: "Selected partner", other: "Selected partners" })}: ${names}`,
  seeResponses: "See responses",
  compare: "Compare responses",
  noResponses: "No responses yet",
  noResponsesEmployer: "Partners you invite, and partners that see this requirement on the job order marketplace, respond here.",
  invitePartners: "Invite partners",
  seeInvitations: "See invitations",
  seeStatus: "See the job order status",
  withdrawn: "Withdrawn",
  withdrawnOn: (date: string) => `Withdrawn <time>${date}</time>`,
  reason: (reason: string) => `Reason: ${reason}`,
  noReason: "No reason given.",
  offerSummary: (workers: number, date: string, fee: string) =>
    `${formatCount(workers, "en")} ${plural("en", workers, { one: "worker", other: "workers" })} from <time>${date}</time> · ${fee}`,
  receivedOn: (date: string) => `Received <time>${date}</time>`,
  versionChanged: (version: number, date: string) => `Version ${formatCount(version, "en")}, changed <time>${date}</time>`,
  noResponsesPartner: "Respond to a job order or to an invitation, and your responses are listed here.",
  seeJobOrders: "See the open job orders",
  pageGone: "That page no longer exists, so the newest responses are shown.",
  offeredOf: (offered: number, needed: number) =>
    `${formatCount(offered, "en")} ${plural("en", offered, { one: "worker", other: "workers" })} offered of ${formatCount(needed, "en")} ${plural("en", needed, { one: "worker", other: "workers" })}`,
  sentOn: (date: string) => `Sent <time>${date}</time>`,
  changedOn: (date: string) => `Changed <time>${date}</time>`,
  showMore: "Show more responses",
  firstPage: "Back to the first page",
};

export const responseViewMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-view.lt"),
  ar: () => import("./response-view.ar"),
  pl: () => import("./response-view.pl"),
  cs: () => import("./response-view.cs"),
  de: () => import("./response-view.de"),
});
