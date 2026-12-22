import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/auth/consents.lt";
import ar from "#translations/auth/consents.ar";
import pl from "#translations/auth/consents.pl";
import cs from "#translations/auth/consents.cs";
import de from "#translations/auth/consents.de";

// The boxes that accept the legal documents. The documents and their titles stay English, so outside English a title
// follows a colon or quotation marks and never takes a grammatical case.
export const en = {
  useAs: (brand: string) => `I want to use ${brand} as`,
  createMyAccount: "Create my account",
  tryAgain: "Try again",
  saveFailed: "We could not save this step. Try again.",
  agreement: {
    accept: "I accept the ",
    read: "I have read the ",
    and: " and the ",
    listComma: ", the ",
    clauseComma: ", ",
    clauseAnd: ", and ",
    age: "I confirm that I am at least 18 years old",
  },
  ageConfirmation: "I confirm that I am at least 18 years old.",
  agreementRequired: "Accept the agreements to create an account.",
  documentChanged: "A legal document has changed. Reload the page to see the current version.",
  acceptDocument: (title: string) => `I accept the ${title}`,
  readDocument: (title: string) => `I have read the ${title}`,
  acceptRequired: (title: string) => `Accept the ${title} to continue.`,
  readRequired: (title: string) => `Confirm that you have read the ${title} to continue.`,
  ageRequired: "Confirm that you are 18 or older to create an account.",
  version: (version: string, date: string) => `Version ${version} · ${date}`,
  draft: "Draft",
  fullTextOf: (title: string) => `of the ${title} (opens in a new tab)`,
  partnerDraftNotice:
    "Draft - not yet approved by legal counsel. Some of the partner documents below are drafts; you accept the version shown.",
  englishOnly: "The documents are in English. The English text is binding.",
  saving: "Saving...",
  couldNotSave: "Could not save your answer",
  couldNotSetUp: "Could not set up your account",
  notSetUpYet: "Your account could not be set up yet.",
  updatedTitle: "Updated documents",
  changedHeading: "Our documents have changed",
  changedLead: "Accept the current version of each document below to continue.",
  acceptAndContinue: "Accept and continue",
};

export const consentMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./consents.lt"),
  ar: () => import("./consents.ar"),
  pl: () => import("./consents.pl"),
  cs: () => import("./consents.cs"),
  de: () => import("./consents.de"),
});
