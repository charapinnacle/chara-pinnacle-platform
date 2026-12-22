import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/response-labels.lt";
import ar from "#translations/network/response-labels.ar";
import pl from "#translations/network/response-labels.pl";
import cs from "#translations/network/response-labels.cs";
import de from "#translations/network/response-labels.de";

// The words of a partner's response that its pages, the form and the comparison share: the status as each side reads it,
// the fee models and the fee in words, the terms beside the fee, the fields of a version, and the documents allowance.
// The fee texts take the amount already formatted for the language.
export const en = {
  partnerStatus: { submitted: "Sent", updated: "Changed", withdrawn: "Withdrawn", shortlisted: "Shortlisted", selected: "Selected", declined: "Declined" },
  employerStatus: { submitted: "Received", updated: "Received", withdrawn: "Withdrawn", shortlisted: "Shortlisted", selected: "Selected", declined: "Declined" },
  updatedBadge: "Updated",
  feeModels: {
    fee_per_hire: "Fee per hire",
    percent_first_year_salary: "Percentage of first-year salary",
    hourly_rate: "Hourly rate",
    monthly_rate: "Monthly rate",
    on_request: "On request",
  },
  feeModelDescriptions: {
    fee_per_hire: "A fixed amount for each worker hired.",
    percent_first_year_salary: "A share of each worker's salary in the first year.",
    hourly_rate: "An amount per hour worked, for staffing.",
    monthly_rate: "An amount per month worked, for staffing.",
    on_request: "You agree the fee with the employer later.",
  },
  percentOfSalary: (percent: string) => `${percent} of first-year salary`,
  perHour: (money: string) => `${money} per hour`,
  perMonth: (money: string) => `${money} per month`,
  perHire: (money: string) => `${money} per hire`,
  feeInclusions: {
    trade_test: "Trade test",
    medical_check: "Medical check",
    visa_and_permit_fees: "Visa and permit fees",
    flights: "Flights",
    first_month_accommodation: "First month's accommodation",
    pre_departure_training: "Pre-departure training",
    insurance: "Insurance",
  },
  listSeparator: ", ",
  notAParty: `${BRAND_NAME} is not a party to any agreement or payment between you and the employer.`,
  notAPartyEmployer: `${BRAND_NAME} is not a party to any agreement or payment between you and the partner.`,
  shown: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "response", other: "responses" })} shown`,
  shownMore: (count: number) =>
    `${formatCount(count, "en")} ${plural("en", count, { one: "response", other: "responses" })} shown, more on the next page`,
  fields: {
    capacity: "Workers offered",
    available_from: "Available from",
    timeline_note: "Timeline",
    experience_note: "Relevant experience",
    fee_model: "Fee model",
    fee_amount: "Fee amount",
    fee_currency: "Fee currency",
    notes: "Notes",
  },
  fee: "Fee",
  notGiven: "Not given",
  notStated: "Not stated",
  terms: {
    feeIncludes: "The fee includes",
    guarantee: "Guarantee",
    noGuarantee: "No guarantee",
    freeReplacement: (days: number) => `Free replacement within ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })}`,
    assignment: "Assignment",
    weeks: (weeks: number) => `${formatCount(weeks, "en")} ${plural("en", weeks, { one: "week", other: "weeks" })}`,
    leadTime: "Lead time",
    weeksToArrival: (weeks: number) =>
      `${formatCount(weeks, "en")} ${plural("en", weeks, { one: "week", other: "weeks" })} from selection to arrival`,
    language: "Language",
    languageAtLeast: (language: string, level: string) => `${language}, at least ${level}`,
    experienceAtLeast: "Experience, at least",
    certificates: "Certificates and tests",
  },
  documentsLimitOne: "You can attach one document",
  documentsLimit: (spelled: string, count: number) =>
    plural("en", count, { one: `You can attach up to ${spelled} document`, other: `You can attach up to ${spelled} documents` }),
};

export const responseLabels = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-labels.lt"),
  ar: () => import("./response-labels.ar"),
  pl: () => import("./response-labels.pl"),
  cs: () => import("./response-labels.cs"),
  de: () => import("./response-labels.de"),
});
