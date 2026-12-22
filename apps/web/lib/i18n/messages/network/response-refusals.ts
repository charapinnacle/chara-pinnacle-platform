import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/response-refusals.lt";
import ar from "#translations/network/response-refusals.ar";
import pl from "#translations/network/response-refusals.pl";
import cs from "#translations/network/response-refusals.cs";
import de from "#translations/network/response-refusals.de";

// What the server says when a response, its documents, a decision on it or the capacity tolerance is refused: the shared
// refusals, the field a refusal of the database names, a response whose status no longer allows the move, the documents
// service and the employer's decisions.
export const en = {
  releaseOff: "Responses cannot be sent or changed at the moment.",
  suspended: "Your company is suspended, so it cannot respond.",
  notListed: "Your company cannot respond at the moment: it must be listed in the partner directories and visible.",
  notAllowed: "You are not allowed to respond for this company.",
  notFound: "This job order is not available. Reload the page.",
  responseNotFound: "This response could not be found. Reload the page.",
  notOpen: "This job order is not open to responses at the moment.",
  closed: "The requirement is closed, so the response can no longer be changed.",
  alreadyResponded: "Your company has already responded to this job order. Open its response from Responses.",
  stale: "Someone changed this response since you opened it. Reload the page to see the current version, then make your changes again.",
  plan: "Responding to job orders needs a paid partner plan.",
  commitment: "Your company's owner must accept the current employer-pays commitment before your company can respond.",
  conditions: "Your company no longer meets the conditions of this job order. Reload the page.",
  scanning: "A document is still being checked, try again in a minute.",
  uploadMissing: "A document is still being uploaded. Wait until it is sent or remove it, then try again.",
  tooManyChanges: "Too many changes were made today. Try again tomorrow.",
  feeRules: "Check the amount and the currency for this fee model.",
  hidden: "This response was hidden by moderation, so it can be neither changed nor withdrawn. The reasons and how to appeal are shown on the response.",
  capacityWhole: "Enter a whole number of at least 1.",
  availableFromLate: "Choose a date within the next 3 years.",
  feeModelRequired: "Choose a fee model.",
  feeModelForKind: "Choose one of the fee models offered here.",
  currencyRequired: "Select a currency from the list.",
  limitReached: "Your plan's limit of responses this month is reached.",
  termsNotSaved: "Your response is saved, but the skills and fee terms were not. Open the response and change it to add them again.",
  documentsNotLoaded: "The documents could not be loaded. Try again in a moment.",
  toleranceRange: "Enter a whole number from 0 to 100.",
  toleranceClosed: "The requirement is closed, so the tolerance can no longer be changed.",
  requirementNotFound: "This requirement could not be found. Reload the page.",
  requirementNotAllowed: "You are not allowed to change this requirement.",
  atMostCharacters: (max: number) => `Write at most ${formatCount(max, "en")} characters, without special characters.`,
  capacityAbove: (max: number) => `You can offer at most ${formatCount(max, "en")} ${plural("en", max, { one: "worker", other: "workers" })}.`,
  experienceLength: (min: number, max: number) => `Describe your relevant experience in ${formatCount(min, "en")} to ${formatCount(max, "en")} characters.`,
  licenceRequired: (country: string) => `A licence for ${country} is required to respond to this job order.`,
  notChangeable: {
    submitted: "This response is sent and can no longer be changed. Reload the page.",
    updated: "This response is changed and can no longer be changed. Reload the page.",
    withdrawn: "This response is withdrawn and can no longer be changed. Reload the page.",
    shortlisted: "This response is shortlisted and can no longer be changed. Reload the page.",
    selected: "This response is selected and can no longer be changed. Reload the page.",
    declined: "This response is declined and can no longer be changed. Reload the page.",
  },
  notWithdrawable: {
    submitted: "This response is sent and can no longer be withdrawn. Reload the page.",
    updated: "This response is changed and can no longer be withdrawn. Reload the page.",
    withdrawn: "This response is withdrawn and can no longer be withdrawn. Reload the page.",
    shortlisted: "This response is shortlisted and can no longer be withdrawn. Reload the page.",
    selected: "This response is selected and can no longer be withdrawn. Reload the page.",
    declined: "This response is declined and can no longer be withdrawn. Reload the page.",
  },
  documents: {
    invalidFile: "Choose a PDF file of up to 15 MB whose name ends in .pdf.",
    notScanned: "This document is still being checked, try again in a minute.",
    responseLimit: "Your plan's limit of responses this month is reached, so no document can be added to a new response.",
    cannotRespond: "Your company cannot respond to this job order at the moment. Reload the page to see why.",
    invalidState: "Documents can no longer be added to or removed from this response. Reload the page.",
    rateLimited: "Too many documents were sent or opened in a short time. Wait a minute and try again.",
    unavailable: "This document is not available. Reload the page.",
    serviceDown: "The document service did not answer. Try again in a moment.",
  },
  decisions: {
    decided: "This response was decided or withdrawn meanwhile. Reload the page to see its status.",
    notOpen: "The requirement is closed or filled, so its responses can no longer be decided.",
    notShortlisted: "Only a shortlisted response can be opened to candidate submissions. Reload the page to see its status.",
    notAllowed: "Only the owner and admins of the company can decide responses.",
  },
};

export const responseRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-refusals.lt"),
  ar: () => import("./response-refusals.ar"),
  pl: () => import("./response-refusals.pl"),
  cs: () => import("./response-refusals.cs"),
  de: () => import("./response-refusals.de"),
});
