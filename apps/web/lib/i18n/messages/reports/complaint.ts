import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/reports/complaint.lt";
import ar from "#translations/reports/complaint.ar";
import pl from "#translations/reports/complaint.pl";
import cs from "#translations/reports/complaint.cs";
import de from "#translations/reports/complaint.de";

// The complaint page (/complaints), its form, its checks and the refusals of its Server Action.
export const en = {
  title: "Make a complaint",
  description: "Tell us what went wrong. Trust & Safety reads every complaint.",
  myReports: "My reports",
  process: "How we handle complaints is set out in the <link>Complaints and Dispute Process</link>.",
  failure: "The complaint was not sent",
  receivedTitle: "Your complaint was received",
  referenceIs: (reference: string) =>
    `Your reference number is <ref>${reference}</ref>. We aim to give you a first answer within 15 business days.`,
  unsent: (files: string, count: number) =>
    `${files} could not be sent. <link>Contact us</link> with your reference number to send ${plural("en", count, { one: "it", other: "them" })} another way.`,
  follow: "You can follow it on <link>My reports</link>, where you will see the outcome and our note.",
  category: "What is your complaint about",
  chooseTopic: "Choose a topic",
  details: "What happened",
  detailsDescription: (max: number, count: string) => `20 to ${max} characters. Do not include passwords. ${count}.`,
  incidentOn: "When it happened (optional)",
  reference: "Reference (optional)",
  referenceDescription: "For example an invoice number, the address of a vacancy or the name of a company.",
  outcome: "What would you like us to do",
  outcomeDescription: (count: string) => `For example a refund, a correction or a review of a decision. ${count}.`,
  files: "Evidence (optional)",
  filesDescription: (max: number) => `Up to ${max} files: screenshots, messages or receipts. PDF, JPG or PNG, up to 15 MB each.`,
  chosenFiles: "Chosen files",
  goodFaith: "I confirm that this complaint is accurate to the best of my knowledge and that I am making it in good faith.",
  sending: "Sending...",
  submit: "Send complaint",
  categories: {
    misleading_or_fraud: "A fake job, a scam or false information",
    fee_demanded_from_worker: "Someone asked me to pay a fee",
    harassment: "Harassment",
    discrimination: "Discrimination",
    privacy_violation: "Misuse of my data or access to my account by someone else",
    account_access: "I cannot use my account",
    decision_challenge: "A decision about my account or my content",
    billing_or_refund: "Billing or a refund",
    technical_problem: "Something on the site does not work",
    other: "Something else",
  },
  chooseCategory: "Choose what your complaint is about.",
  describe: "Describe what happened.",
  describeMore: "Describe what happened in at least 20 characters.",
  useAtMost: (max: number) => `Use at most ${max} characters.`,
  sayOutcome: "Say what you would like us to do.",
  dateNotFuture: "Choose a date that is not in the future.",
  confirmGoodFaith: "Confirm that your complaint is accurate and made in good faith.",
  tooManyFiles: (max: number) => `Attach up to ${max} files.`,
  fileRefused: "This file cannot be attached.",
  tooManyToday: "You have sent five complaints today. Try again tomorrow, or email support.",
  checkValue: "Check this value.",
};

export const complaintMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./complaint.lt"),
  ar: () => import("./complaint.ar"),
  pl: () => import("./complaint.pl"),
  cs: () => import("./complaint.cs"),
  de: () => import("./complaint.de"),
});
