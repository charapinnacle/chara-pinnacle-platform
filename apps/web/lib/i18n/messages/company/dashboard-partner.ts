import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/dashboard-partner.lt";
import ar from "#translations/company/dashboard-partner.ar";
import pl from "#translations/company/dashboard-partner.pl";
import cs from "#translations/company/dashboard-partner.cs";
import de from "#translations/company/dashboard-partner.de";

// The dashboard of a recruitment or staffing company: the question it answers, the next actions, the plan line, the row
// of activity figures and the state of the review. A <date></date> tag stands for the date element the page puts there.
export const en = {
  questions: {
    recruitment_company: "Which employers need workers I can recruit?",
    staffing_company: "Which employers need the workforce I can provide?",
  },
  profileActions: {
    legal_entity_identifier: "Add your company registration number or other identifier to complete your workforce profile",
    sources_from: "Add the countries you source workers from to complete your workforce profile",
    serves_market: "Add the countries you serve to complete your workforce profile",
    occupations: "Add the occupations you recruit or supply to complete your workforce profile",
    recruitment_type: "Add your recruitment type to complete your workforce profile",
    staffing_types: "Add your staffing types to complete your workforce profile",
    employer_pays_commitment: "Add the employer-pays commitment to complete your workforce profile",
    agency_licence: "Add a current licence to complete your workforce profile",
    workforce_listing: "Add the workers you can supply to complete your workforce profile",
  },
  profileActionOther: "Add the missing details to complete your workforce profile",
  actions: {
    review: "Answer the request of our team and submit your company again",
    stale: (count: number) =>
      plural("en", count, {
        one: `Confirm ${formatCount(count, "en")} listing hidden from search`,
        other: `Confirm ${formatCount(count, "en")} listings hidden from search`,
      }),
    due: (count: number) =>
      plural("en", count, {
        one: `Confirm ${formatCount(count, "en")} listing due for confirmation`,
        other: `Confirm ${formatCount(count, "en")} listings due for confirmation`,
      }),
    listingsRecruitment: "Add your recruiting capacity, by country and occupation",
    listingsStaffing: "Add the workers you can supply, by country and occupation",
    expired: (count: number) =>
      plural("en", count, {
        one: `Renew ${formatCount(count, "en")} expired licence`,
        other: `Renew ${formatCount(count, "en")} expired licences`,
      }),
    expiring: (count: number) =>
      plural("en", count, {
        one: `Update ${formatCount(count, "en")} licence that expires soon`,
        other: `Update ${formatCount(count, "en")} licences that expire soon`,
      }),
    licences: "Add the licence you hold for each country where you work",
  },
  notIncluded: (label: string) => `${label}: not included in your plan`,
  noLimit: (noun: string, label: string, count: string) => `${count} ${noun} (no limit)`,
  responsesPaused: "Responses and submissions are paused",
  overLimit: "over the limit",
  limitReached: "limit reached",
  withinLimits: "Within your plan's limits",
  planAndUsage: "Plan and usage",
  freeMonthEnds: "Free month ends <date></date>",
  upgrade: "Upgrade",
  managePlan: "Manage plan",
  ownerChoosesPlan: "An owner or admin chooses the plan.",
  seeUsage: "See usage",
  usageOfPlan: "Usage of your plan",
  nextActions: "Next actions",
  nothingNeedsAttention: "Nothing needs your attention now. Keep your listings confirmed so employers see your current capacity.",
  ownerKeepsUpToDate: "Your owner or an administrator keeps the profile, listings and licences of your company up to date.",
  commitmentNotLoaded: "The employer-pays commitment could not be loaded",
  reviewNotLoaded: "The review state could not be loaded",
  planUsageNotLoaded: "The plan and its usage could not be loaded",
  enterCodeToSeePlan: "Enter your two-step code to see your plan and its usage.",
  ownersSeePlanOnceSetUp: "Owners and admins see the plan and its usage once two-step verification is set up.",
  figuresNotLoaded: "The figures of your company could not be loaded",
  profileHidden: "Our team has hidden your profile from the partner directories.",
  seeWhy: "See why on your workforce profile",
  capacityListings: "Capacity listings",
  workforceListings: "Workforce listings",
  yourActivity: "Your activity",
  fittingJobOrders: "Fitting job orders",
  workforceRequests: "Workforce requests",
  fromEmployers: (count: number) =>
    plural("en", count, { one: `From ${formatCount(count, "en")} employer`, other: `From ${formatCount(count, "en")} employers` }),
  invitationsWaiting: "Invitations waiting",
  responses: "Responses",
  shortlistedSelected: (shortlisted: number, selected: number) =>
    `${formatCount(shortlisted, "en")} shortlisted, ${formatCount(selected, "en")} selected`,
  candidatesSubmitted: "Candidates submitted",
  hired: (count: number) => `${formatCount(count, "en")} hired`,
  partnerRequestsWaiting: "Partner requests waiting",
  unreadNotLoaded: "Your unread messages could not be loaded",
  fewerThanMatch: (count: number) => `Fewer than ${formatCount(count, "en")} match`,
  listingsNotLoaded: "The listings could not be loaded",
  needConfirming: (count: number) =>
    plural("en", count, { one: `${formatCount(count, "en")} needs confirming`, other: `${formatCount(count, "en")} need confirming` }),
  notInPlan: "Not in your plan",
  currentLicences: (count: number) => plural("en", count, { one: "Current licence", other: "Current licences" }),
  expired: (count: number) => `${formatCount(count, "en")} expired`,
  expiresSoon: (count: number) =>
    plural("en", count, { one: `${formatCount(count, "en")} expires soon`, other: `${formatCount(count, "en")} expire soon` }),
  profileViews: "Profile views, 30 days",
  followersNotLoaded: "The follower count could not be loaded",
  followers: "Followers",
  decided: {
    info_requested: {
      title: "Our team asked for more information",
      text: "Check the step our team named, then submit your company again.",
    },
    listed: { title: "Your company is listed", text: "Employers can find it in the partner directories." },
    declined: { title: "Your company is not listed", text: "Our team decided not to list it in the partner directories." },
  },
  checkStep: {
    company: "Check your company details, then submit your company again.",
    where_you_serve: "Check where you serve and what you offer, then submit your company again.",
    commitments: "Check the employer-pays commitment, then submit your company again.",
    licences: "Check your licences, then submit your company again.",
  },
  staysListedMeanwhile: "Your company stays listed meanwhile.",
  waitingForReview: "Your company is waiting for review",
  reviewing: (name: string, days: number) =>
    `Our team is reviewing ${name}. A review usually takes ${plural("en", days, { one: "one working day", other: `${days} working days` })}.`,
  staysListedDuringReview: "Your company stays listed while our team reviews the change.",
  notShownUntilDone: "Until it is done, your company is not shown to employers.",
  reviewAndSubmitAgain: "Review and submit again",
  howToAppeal: "How to appeal this decision",
  messageFromTeam: "Message from our team",
  reason: "Reason",
  updateProfile: "Update your workforce profile",
  seeProfile: "See your workforce profile",
};

export const dashboardPartnerMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./dashboard-partner.lt"),
  ar: () => import("./dashboard-partner.ar"),
  pl: () => import("./dashboard-partner.pl"),
  cs: () => import("./dashboard-partner.cs"),
  de: () => import("./dashboard-partner.de"),
});
