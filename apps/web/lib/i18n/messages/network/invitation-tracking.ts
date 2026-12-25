import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/invitation-tracking.lt";
import ar from "#translations/network/invitation-tracking.ar";
import pl from "#translations/network/invitation-tracking.pl";
import cs from "#translations/network/invitation-tracking.cs";
import de from "#translations/network/invitation-tracking.de";

// The employer's side of the invitations (FR-O1 step Track, AC9; FR-M3 AC9): the partners invited to one requirement with
// their status and dates (in a <time> tag), where each was chosen and the criteria it met then, the block of the
// requirement page and the plan's allowance. criteria is each criterion as the sentence after "Criteria met then" lists it.
export const en = {
  title: "Invitations",
  requirementsCrumb: "Workforce requirements",
  intro: (title: string) =>
    `The recruitment and staffing companies invited to ${title}, newest first. Each invited partner sees the requirement and your company name, and accepts or declines.`,
  introNotOpen: "Partners can be invited while the requirement is open.",
  noneInvited: "No partners invited yet",
  noneInvitedDescription: "Invite recruitment and staffing companies from the directory, a partner profile or the suggestions for this requirement.",
  findPartners: "Find partners",
  suggestedPartners: "Suggested partners",
  invitedPartners: "Invited partners",
  dates: {
    invited: (date: string) => `Invited <time>${date}</time>`,
    seen: (date: string) => `Seen <time>${date}</time>`,
    answered: (date: string) => `Answered <time>${date}</time>`,
    responded: (date: string) => `Responded <time>${date}</time>`,
    withdrawn: (date: string) => `Withdrawn <time>${date}</time>`,
    expired: (date: string) => `Expired <time>${date}</time>`,
  },
  seeResponse: "See the response",
  seeResponseOf: (name: string) => `See the response of ${name}`,
  reason: (reason: string) => `Reason: ${reason}`,
  noReason: "No reason given.",
  sources: {
    suggestions: "Invited from the suggestions",
    directory: "Invited from the directory",
    profile: "Invited from the partner profile",
    saved: "Invited from your saved partners",
  },
  sourceWithCriteria: (source: string, criteria: string) => `${source}. Criteria met then: ${criteria}.`,
  criteriaSeparator: "; ",
  criteria: {
    industry: "works in your industry",
    recruitment_type: "offers the type of recruitment you need",
    capacity: "current listings cover the number of workers you need for every occupation",
    available_before_start: "enough workers for every occupation are available by your start date",
  },
  follow: "Follow each partner you invited: whether they saw, accepted or declined the invitation.",
  seeInvitations: "See invitations",
  usedOnPlan: (used: number, limit: number, plan: string) =>
    `${formatCount(used, "en")} of ${formatCount(limit, "en")} ${plural("en", limit, { one: "invitation", other: "invitations" })} used on your ${plan} plan.`,
  usedOnYourPlan: (used: number, limit: number) =>
    `${formatCount(used, "en")} of ${formatCount(limit, "en")} ${plural("en", limit, { one: "invitation", other: "invitations" })} used on your plan.`,
  makeRoom: "Withdrawing an invitation before a response makes room.",
};

export const invitationTrackingMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./invitation-tracking.lt"),
  ar: () => import("./invitation-tracking.ar"),
  pl: () => import("./invitation-tracking.pl"),
  cs: () => import("./invitation-tracking.cs"),
  de: () => import("./invitation-tracking.de"),
});
