import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/partner-moderation.lt";
import ar from "#translations/admin/partner-moderation.ar";
import pl from "#translations/admin/partner-moderation.pl";
import cs from "#translations/admin/partner-moderation.cs";
import de from "#translations/admin/partner-moderation.de";

// What staff read of a partner to decide on it: its availability listings and the decisions taken so far.
export const en = {
  availabilityListings: "Availability listings",
  noListings: "This partner has no availability listings.",
  listingsCaption: "Availability listings, stale ones included",
  listingColumns: { occupation: "Occupation", sourceCountry: "Source country", workers: "Workers", confirmed: "Confirmed" },
  workers: (available: string, monthly: string, from: string) => `${available} available, ${monthly} per month, from ${from}`,
  stale: "Stale",
  decisions: "Decisions on this partner",
  noDecisions: "No decision has been taken on this partner.",
  decisionsCaption: "Decisions on this partner, newest first",
  decisionColumns: { time: "Time", decision: "Decision", reasons: "Statement of reasons", report: "Report" },
  history: {
    content_hidden: "Partner profile hidden",
    content_unhidden: "Partner profile shown again",
    organization_suspended: "Organisation suspended",
    organization_reinstated: "Organisation reinstated",
  },
  ownFinding: "Own finding",
};

export const partnerModerationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partner-moderation.lt"),
  ar: () => import("./partner-moderation.ar"),
  pl: () => import("./partner-moderation.pl"),
  cs: () => import("./partner-moderation.cs"),
  de: () => import("./partner-moderation.de"),
});
