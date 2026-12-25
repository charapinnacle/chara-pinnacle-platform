import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/invitation-invite.lt";
import ar from "#translations/network/invitation-invite.ar";
import pl from "#translations/network/invitation-invite.pl";
import cs from "#translations/network/invitation-invite.cs";
import de from "#translations/network/invitation-invite.de";

// Inviting partners to a requirement (FR-O1 AC12, FR-M3 AC7): from the suggestions, a partner profile or the saved
// partners, with the plan's allowance of the requirement, the confirmation and the form's errors.
export const en = {
  usageUsed: (used: number, limit: number) =>
    `${formatCount(used, "en")} of ${formatCount(limit, "en")} ${plural("en", limit, { one: "invitation", other: "invitations" })} used`,
  usageSent: (used: number) => `${formatCount(used, "en")} ${plural("en", used, { one: "invitation", other: "invitations" })} sent`,
  selected: (count: number) => `${formatCount(count, "en")} selected`,
  sentTo: (count: number, names: string) => `${plural("en", count, { one: "Invitation", other: "Invitations" })} sent to ${names}.`,
  alreadyInvited: (name: string, status: string) => `${name} already has an invitation to this requirement: ${status}.`,
  sentFor: (partner: string, employer: string, requirement: string) => `Invitation sent to ${partner} for ${requirement} by ${employer}.`,
  sentBy: (partner: string, employer: string) => `Invitation sent to ${partner} by ${employer}.`,
  aPartner: "A partner",
  nobodyInvited: "Nobody was invited",
  inviteSelected: (count: number) => `Invite selected (${formatCount(count, "en")})`,
  makeRoom: "Nobody was invited. Select fewer partners, or withdraw an invitation before a response to make room.",
  invitePartner: (name: string) => `Invite ${name}`,
  invite: "Invite",
  inviteToRequirement: (name: string) => `Invite ${name} to a requirement`,
  invitedTo: "Requirements this partner is invited to",
  alreadyEach: (name: string) => `${name} already has an invitation to each of your open requirements.`,
  close: "Close",
  notInvited: "The partner was not invited",
  alreadyHas: (name: string) => `${name} already has an invitation to this requirement`,
  statusLine: (status: string) => `Status: ${status}.`,
  invitationSentTo: (name: string) => `Invitation sent to ${name}`,
  wasNotInvited: (name: string) => `${name} was not invited.`,
  seesRequirement: (name: string) => `${name} sees the requirement and the name of the employer that invites, and can accept or decline.`,
  openRequirementsOf: (employer: string) => `Open requirements of ${employer}`,
  cancel: "Cancel",
  sendInvitation: "Send invitation",
  errors: {
    chooseRequirement: "Choose a requirement.",
    selectAtLeastOne: "Select at least one partner to invite.",
    selectAtMost: (max: number) => `Select at most ${max} partners at a time.`,
  },
};

export const inviteMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./invitation-invite.lt"),
  ar: () => import("./invitation-invite.ar"),
  pl: () => import("./invitation-invite.pl"),
  cs: () => import("./invitation-invite.cs"),
  de: () => import("./invitation-invite.de"),
});
