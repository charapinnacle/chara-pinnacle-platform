import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/response-eligibility.lt";
import ar from "#translations/network/response-eligibility.ar";
import pl from "#translations/network/response-eligibility.pl";
import cs from "#translations/network/response-eligibility.cs";
import de from "#translations/network/response-eligibility.de";

// Whether a partner can respond to a job order now, and the missing condition by name when it cannot.
export const en = {
  heading: "Your eligibility to respond",
  responded: "Your company responded to this job order.",
  seeResponse: "See your response",
  canRespondUsage: (used: number, limit: number) =>
    `You can respond: ${formatCount(used, "en")} of ${formatCount(limit, "en")} responses used this month`,
  canRespond: "You can respond to this job order.",
  offerUpTo: (count: number) => `You can offer up to ${formatCount(count, "en")} ${plural("en", count, { one: "worker", other: "workers" })}.`,
  respond: "Respond",
  usedThisMonth: (used: number, limit: number) => `You have used ${formatCount(used, "en")} of ${formatCount(limit, "en")} responses this month.`,
  countRestarts: (date: string) => `The count starts again on ${date}.`,
  commitmentOwner: "The employer-pays commitment must be accepted by your company's owner before your company can respond.",
  plan: "Responding to job orders needs a paid partner plan.",
  choosePlan: "Choose a plan",
  ownersChoosePlan: "Your company's owners and admins choose the plan.",
  licence: (country: string) => `A licence for ${country} is required to respond to this job order.`,
  addLicence: "Add a licence",
  ownersAddLicences: "Your company's owners and admins add licences in the workforce profile.",
  cannotRespond: "Your company cannot respond to this job order at the moment.",
  notOpen: "This job order is not open to responses at the moment.",
};

export const responseEligibilityMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./response-eligibility.lt"),
  ar: () => import("./response-eligibility.ar"),
  pl: () => import("./response-eligibility.pl"),
  cs: () => import("./response-eligibility.cs"),
  de: () => import("./response-eligibility.de"),
});
