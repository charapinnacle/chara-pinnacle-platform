import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/connections-refusals.lt";
import ar from "#translations/network/connections-refusals.ar";
import pl from "#translations/network/connections-refusals.pl";
import cs from "#translations/network/connections-refusals.cs";
import de from "#translations/network/connections-refusals.de";

// Why a connection action was refused: Send inquiry, Request workforce, Invite to job, Decline, Save partner and Follow.
export const en = {
  messagesOff: "Messages are not available at the moment.",
  notFound: "This company cannot be contacted at the moment.",
  employerOnly: "Only employers send inquiries and workforce requests.",
  organizationSuspended: "Your organisation is suspended and cannot contact anyone at the moment.",
  conversationClosed: "This conversation is closed for new messages.",
  conversationOrgSuspended: "No new messages can be sent while an organisation in this conversation is suspended.",
  directHiringBlocked: "The rules of the worker's country do not allow direct hiring for this vacancy's country.",
  licensedPartnerRequired: "The rules of the worker's country ask for a licensed recruitment partner for this vacancy's country.",
  partnerPairNotAllowed: "A staffing company sends inquiries to recruitment companies only.",
  inquiryToSelf: "Your company cannot send an inquiry to itself.",
  notListed: "Your company can contact other companies once it is listed in the directory.",
  forbidden: "You cannot do this for your organisation.",
  notInPlan: "Contacting partners needs a paid plan. An owner or administrator can upgrade it.",
  rateLimited: "You sent many inquiries or messages in a short time. Please try again later.",
  partnerInvitationsPerDay: "Your organisation sent the most partner invitations for today. Try again tomorrow.",
  openInvitation: "This worker already has an invitation to this vacancy waiting.",
  alreadyApplied: "This worker already applied to this vacancy.",
  jobNotOpen: "This vacancy is not open. Choose an open vacancy.",
  notStaffing: "This company does not offer staffing.",
  checkInquiry: "Check the inquiry: it is too short, too long or has special characters.",
  inquiryWaitingBetweenPartners: "An inquiry between your company and this company is still waiting for an answer. Continue in its conversation.",
  inquiryWaiting: "Your earlier inquiry to this company is still waiting for an answer. Continue in its conversation.",
  checkField: "Check this field.",
  addIndustry: "Add your organisation's industry to its details first.",
  checkMessage: "Check the message: it is too long or has special characters.",
  alreadyAnswered: "This has already been answered.",
  cannotAnswer: "You cannot answer this.",
  tooManyChanges: "Too many changes in a short time. Please try again later.",
  savingOff: "Saving and following are not available at the moment.",
  partnerCannotBeSaved: "This partner can no longer be saved.",
  onlyEmployersSave: "Only members of an employer can save partners.",
  companyCannotBeFollowed: "This company can no longer be followed.",
  ownCompany: "You cannot follow your own company.",
  employerFollowsEmployer: "Employers cannot follow other employers.",
  accountSuspended: "Your account is suspended, so you cannot follow companies.",
  accountKindRequired: "Finish setting up your account to follow companies.",
};

export const connectionRefusalMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./connections-refusals.lt"),
  ar: () => import("./connections-refusals.ar"),
  pl: () => import("./connections-refusals.pl"),
  cs: () => import("./connections-refusals.cs"),
  de: () => import("./connections-refusals.de"),
});
