import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-members.lt";
import ar from "#translations/company/org-members.ar";
import pl from "#translations/company/org-members.pl";
import cs from "#translations/company/org-members.cs";
import de from "#translations/company/org-members.de";

// The team page and the invitations shown to a person who already has a company account.
export const en = {
  title: "Team",
  teamMember: "Team member",
  aTeamMember: "a team member",
  notRequired: "Not required",
  enrolled: "Enrolled",
  notEnrolled: "Not enrolled",
  askedToBecomeOwner: (from: string, organization: string, date: string) =>
    `${from} asked you to become the owner of ${organization}. If you confirm, you become the owner and they become an administrator. This request expires on ${date}.`,
  waitingFor: (name: string, date: string) =>
    `Waiting for ${name} to confirm becoming the owner. This request expires on ${date}.`,
  onlyMemberTitle: "You are the only member",
  onlyMemberPartner: "Invite colleagues to keep your workforce profile, listings and licences up to date with you.",
  onlyMemberEmployer: "Invite colleagues to work on vacancies and applicants with you.",
  members: "Members",
  twoStep: "Two-step verification",
  showMore: "Show more members",
  backToFirst: "Back to the first members",
  invitations: "Invitations",
  expired: "Expired",
  pendingExpires: (date: string) => `Pending, expires on ${date}`,
  noLongerValid: "No longer valid, the person who sent it left or changed role",
  ownership: "Ownership",
  ownershipIntro: "There is always exactly one owner. To hand the role over, choose a member who then has to confirm.",
  teamInvitations: "Team invitations",
  invitedAs: {
    admin: (organization: string, date: string) =>
      `<strong>${organization}</strong> invited you to join its team as administrator. The invitation is valid until ${date}.`,
    member: (organization: string, date: string) =>
      `<strong>${organization}</strong> invited you to join its team as member. The invitation is valid until ${date}.`,
  },
};

export const orgMembersMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-members.lt"),
  ar: () => import("./org-members.ar"),
  pl: () => import("./org-members.pl"),
  cs: () => import("./org-members.cs"),
  de: () => import("./org-members.de"),
});
