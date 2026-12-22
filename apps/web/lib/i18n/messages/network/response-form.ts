import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/response-form.lt";
import ar from "#translations/network/response-form.ar";
import pl from "#translations/network/response-form.pl";
import cs from "#translations/network/response-form.cs";
import de from "#translations/network/response-form.de";

// The partner's response form: the workers offered, the timeline and experience, the workers' skills, the proposal with
// its fee and terms, and what the form says when it is sent or refused.
export const en = {
  notSaved: "Your changes were not saved",
  notSent: "Your response was not sent",
  limitReached: "Your plan's limit of responses this month is reached.",
  savedTermsMissing: "Changes saved, terms missing",
  sentTermsMissing: "Response sent, terms missing",
  saved: "Changes saved",
  sent: "Response sent",
  reload: "Reload the page",
  capacity: "Workers you can supply",
  capacityDescription: (needed: number, max: number) =>
    `The employer needs ${formatCount(needed, "en")}. You can offer at most ${formatCount(max, "en")}.`,
  availableFrom: "Available from",
  availableFromDescription: "Today or later, within the next 3 years.",
  timeline: "Timeline (optional)",
  timelineDescription: (max: number) =>
    `How and when you would supply the workers. Up to ${formatCount(max, "en")} ${plural("en", max, { one: "character", other: "characters" })}.`,
  experience: "Relevant experience",
  experienceDescription: (count: string) => `Your experience with these occupations and this destination. ${count}.`,
  skills: "The workers' skills (optional)",
  language: "Language",
  chooseLanguage: "Choose a language",
  noLanguage: "No matching language",
  languageDescription: "Usually the language of the destination country.",
  level: "Level, at least",
  chooseLevel: "Choose a level",
  minExperience: "Experience, at least (years)",
  certificates: "Certificates and tests",
  certificatesDescription: (max: number) =>
    `For example "ISO 9606-1 welders, 3G and 6G, trade-tested". Up to ${formatCount(max, "en")} ${plural("en", max, { one: "character", other: "characters" })}.`,
  proposal: "Your proposal",
  notAParty: `${BRAND_NAME} is not a party to any agreement or payment between you and the employer. The employer and your company agree the contract and any payment outside the platform.`,
  feeModel: "Fee model",
  percentage: "Percentage",
  amount: "Amount",
  percentageDescription: "Above 0 and at most 100, for example 12.5.",
  amountDescription: "For example 1500 or 1500.50.",
  currency: "Currency",
  chooseCurrency: "Choose a currency",
  noCurrency: "No matching currency",
  feeIncludes: "The fee includes (optional)",
  guarantee: "Guarantee period (days)",
  guaranteeOptional: "Guarantee period (days, optional)",
  guaranteeDescription: "A free replacement if a hire leaves within it; 0 for none.",
  assignment: "Assignment length (weeks)",
  assignmentOptional: "Assignment length (weeks, optional)",
  assignmentDescription: "How long the workers stay on your payroll at the employer.",
  leadTime: "Lead time (weeks, optional)",
  leadTimeDescription: "From the employer's selection to the workers' arrival.",
  notes: "Notes (optional)",
  notesDescription: (max: number) =>
    `Anything else the employer should know about your proposal. Up to ${formatCount(max, "en")} ${plural("en", max, { one: "character", other: "characters" })}.`,
  sendingNew: "A document is still being sent. You can send your response once it has arrived.",
  sendingEdit: "A document is still being sent. You can save your changes once it has arrived.",
  save: "Save changes",
  send: "Send response",
};

export const responseFormMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-form.lt"),
  ar: () => import("./response-form.ar"),
  pl: () => import("./response-form.pl"),
  cs: () => import("./response-form.cs"),
  de: () => import("./response-form.de"),
});
