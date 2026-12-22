import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/application-refusals.lt";
import ar from "#translations/worker/application-refusals.ar";
import pl from "#translations/worker/application-refusals.pl";
import cs from "#translations/worker/application-refusals.cs";
import de from "#translations/worker/application-refusals.de";

// What the apply, withdraw and save actions answer when they refuse, in terms the candidate can act on (D89), and the
// passport fields an application needs. fieldsInSentence are the fields as the sentence of addFields lists them.
export const en = {
  fields: { first_name: "First name", last_name: "Last name", current_country: "Current country", occupation_id: "Occupation" },
  fieldsInSentence: { first_name: "first name", last_name: "last name", current_country: "current country", occupation_id: "occupation" },
  addField: {
    first_name: "Add your first name",
    last_name: "Add your last name",
    current_country: "Add your current country",
    occupation_id: "Add your occupation",
  },
  completePassport: "Complete your passport before you apply.",
  openPassport: "Open your passport",
  addFields: (fields: string) => `Add your ${fields} to your passport before you apply.`,
  rateLimitedLater: "You have sent many applications in a short time. Try again later.",
  rateLimitedIn: (inMinutes: string) => `You have sent many applications in a short time. Try again ${inMinutes}.`,
  documentNotFound: "One of the selected documents is no longer available. Reload the page and choose again.",
  notCandidate: "Only an active candidate account can apply.",
  accountInactive: "Your account is being closed, so you cannot apply. Cancel the closure in your settings to apply again.",
  goToSettings: "Go to settings",
  directHiringBlocked:
    "Direct hiring from your country to the country of this vacancy is not allowed, so you cannot apply directly. A licensed recruitment partner can help you.",
  coverNoteTooLong: "Your cover note is too long. Shorten it and submit again.",
  tooManyDocuments: "You selected too many documents. Choose fewer and submit again.",
  fault: (reference: string) => `Applications are temporarily unavailable. Please try again later. Reference: ${reference}.`,
  notFound: "This application could not be found.",
  notWithdrawable: "This application can no longer be withdrawn. Reload to see its stage.",
  notSavable: "This vacancy can no longer be saved.",
  onlyCandidatesSave: "Only candidates can save vacancies.",
};

export const applicationRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./application-refusals.lt"),
  ar: () => import("./application-refusals.ar"),
  pl: () => import("./application-refusals.pl"),
  cs: () => import("./application-refusals.cs"),
  de: () => import("./application-refusals.de"),
});
