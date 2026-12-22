import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-team.lt";
import ar from "#translations/company/org-team.ar";
import pl from "#translations/company/org-team.pl";
import cs from "#translations/company/org-team.cs";
import de from "#translations/company/org-team.de";

// The controls of the team page: invitations and their link, the role and removal of a member, and the ownership transfer.
export const en = {
  couldNotAccept: "Could not accept the invitation",
  accepting: "Accepting...",
  acceptInvitation: "Accept invitation",
  couldNotCopy: "Could not copy the link",
  copyByHand: "Select the link and copy it by hand.",
  emailing: (email: string) =>
    `We are emailing the invitation to <email>${email}</email>. If it does not arrive, copy the link now and send it to them yourself: it is shown only once.`,
  role: "Role",
  expiresOn: "Expires on",
  invitationLink: "Invitation link",
  copied: "Copied",
  copyLink: "Copy link",
  done: "Done",
  inviteMember: "Invite member",
  inviteTitle: "Invite a team member",
  couldNotCreate: "Could not create the invitation",
  viewPlans: "View plans",
  emailAddress: "Email address",
  chooseRole: "Choose a role",
  cancel: "Cancel",
  creating: "Creating invitation...",
  create: "Create invitation",
  couldNotChangeRole: "Could not change the role",
  couldNotRemove: "Could not remove the member",
  nowAdmin: (name: string) => `${name} is now an administrator`,
  nowMember: (name: string) => `${name} is now a member`,
  makeAdmin: "Make administrator",
  makeMember: "Make member",
  forName: (name: string) => ` for ${name}`,
  remove: "Remove",
  removeName: (name: string) => ` ${name}`,
  removeTitle: (name: string) => `Remove ${name}?`,
  removeBody: (name: string) => `${name} loses access to this organisation at once and is signed out of ${BRAND_NAME}.`,
  removeMember: "Remove member",
  removed: (name: string) => `${name} was removed`,
  transferOwnership: "Transfer ownership",
  couldNotStart: "Could not start the transfer",
  theNewOwner: "the new owner",
  waitingFor: (name: string) => `Waiting for ${name} to confirm`,
  nothingChanges: "Nothing changes until they confirm.",
  transferIntro: "The person you choose must confirm within 7 days. When they do, they become the owner and you become an administrator.",
  newOwner: "New owner",
  chooseMember: "Choose a team member",
  starting: "Starting transfer...",
  start: "Start transfer",
  couldNotCancel: "Could not cancel the transfer",
  couldNotConfirm: "Could not confirm the transfer",
  cancelled: "The transfer was cancelled",
  nowOwner: "You are now the owner",
  cancelTransfer: "Cancel transfer",
  becomeOwner: "Become the owner",
  couldNotResend: "Could not resend the invitation",
  resend: "Resend",
  resendTo: (email: string) => ` invitation to ${email}`,
};

export const orgTeamMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-team.lt"),
  ar: () => import("./org-team.ar"),
  pl: () => import("./org-team.pl"),
  cs: () => import("./org-team.cs"),
  de: () => import("./org-team.de"),
});
