import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-status.lt";
import ar from "#translations/network/requirement-status.ar";
import pl from "#translations/network/requirement-status.pl";
import cs from "#translations/network/requirement-status.cs";
import de from "#translations/network/requirement-status.de";

// The status actions of a workforce requirement (FR-M2 AC12): the buttons, the dialogs to publish, close and mark as
// filled, their confirmations, and who can see a published requirement.
export const en = {
  failure: "The requirement was not changed",
  heading: "Status actions",
  buttons: { publish: "Publish", reopen: "Reopen", pause: "Pause", close: "Close", fill: "Mark as filled" },
  extendBy: (days: number) => `Extend by ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })}`,
  done: {
    reopened: "The requirement is open again",
    paused: "The requirement is paused",
    extended: "The closing date is moved",
    filled: "The requirement is marked as filled",
    published: "The requirement is published",
    closed: "The requirement is closed",
  },
  notOpened: "This requirement was not opened.",
  notOpenedMakeRoom: "This requirement was not opened. Pause or close an open requirement to make room.",
  notOpenedFeature: "This requirement was not opened. Edit it to keep one destination country, or <link>upgrade your plan</link>.",
  cancel: "Cancel",
  publishTitle: "Publish this requirement",
  closeTitle: "Close this requirement",
  fillTitle: "Mark this requirement as filled?",
  fillBody: "This is final. A filled requirement cannot be reopened or changed again, and partners can no longer respond to it.",
  publishFailure: "The requirement was not published",
  whoCanSeeIt: "Who can see it?",
  visibility: { private: "Only partners I invite", job_order_marketplace: "Job order marketplace" },
  visibilityDescriptions: {
    private: "Only the recruitment and staffing companies you invite see it.",
    job_order_marketplace: "Listed partners that serve the country and the occupations see it as a job order and can respond.",
  },
  showIdentity: "Show our company name",
  showIdentityMeta: "Off: partners see your industry and the country only, until you invite or shortlist them.",
  closesOn: (date: string, days: number) => `Published today, it closes on ${date} unless you extend it by ${days} days at a time.`,
  publishSubmit: "Publish requirement",
  closeFailure: "The requirement was not closed",
  closeBody: "A closed requirement cannot be reopened. Partners can no longer respond, and what they sent stays readable.",
  closeLegend: "Why are you closing it?",
  reasons: {
    filled: { label: "Filled", description: "You found the workers. This is final." },
    cancelled: { label: "Cancelled", description: "You no longer need the workers. This is final." },
  },
  closeSubmit: "Close requirement",
  chooseVisibility: "Choose who can see this requirement.",
  chooseCloseReason: "Choose why you close this requirement.",
};

export const requirementStatusTexts = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-status.lt"),
  ar: () => import("./requirement-status.ar"),
  pl: () => import("./requirement-status.pl"),
  cs: () => import("./requirement-status.cs"),
  de: () => import("./requirement-status.de"),
});
