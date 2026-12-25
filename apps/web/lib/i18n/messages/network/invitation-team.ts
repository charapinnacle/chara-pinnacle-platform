import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/invitation-team.lt";
import ar from "#translations/network/invitation-team.ar";
import pl from "#translations/network/invitation-team.pl";
import cs from "#translations/network/invitation-team.cs";
import de from "#translations/network/invitation-team.de";

// The page of a link that invites a person to join a team (FR-J1): who it is for, the account it needs, and the way to
// accept it. Email addresses sit in a <strong> or <email> tag. roleInSentence is the role inside the English sentence,
// after a label or as a noun in the other languages. createAccount takes invitationAccountLabel, already in the case
// "create" takes.
export const en = {
  title: "Team invitation",
  joinInvitation: (organization: string) => `Invitation to join ${organization}`,
  forEmail: (email: string, user: string) =>
    `This invitation is for <strong>${email}</strong>. You are logged in as <strong>${user}</strong>, so you cannot accept it.`,
  shareLink: (email: string) =>
    `If you sent this invitation, share the link with the person it is for. If it is for you, log out and open it again with <email>${email}</email>.`,
  logOutAndContinue: "Log out and continue",
  backToDashboard: "Back to your dashboard",
  noLongerValid: "This invitation is no longer valid. Ask the person who invited you for a new link.",
  join: (organization: string) => `Join ${organization}`,
  invitedAs: (role: string, email: string, date: string) =>
    `You are invited as ${role}. The invitation was sent to ${email} and is valid until ${date}.`,
  roleInSentence: { owner: "owner", admin: "administrator", member: "member" },
  createAccount: (account: string) => `Create ${account}`,
  haveAccount: "I already have an account",
};

export const teamInvitationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./invitation-team.lt"),
  ar: () => import("./invitation-team.ar"),
  pl: () => import("./invitation-team.pl"),
  cs: () => import("./invitation-team.cs"),
  de: () => import("./invitation-team.de"),
});
