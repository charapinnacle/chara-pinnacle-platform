import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/invitation-inbox.lt";
import ar from "#translations/network/invitation-inbox.ar";
import pl from "#translations/network/invitation-inbox.pl";
import cs from "#translations/network/invitation-inbox.cs";
import de from "#translations/network/invitation-inbox.de";

// The partner's side of the invitations (FR-O1 AC8): the inbox, one invitation with its next step, and the response form
// reached from it. Dates sit in a <time> tag, the employer's name in an <employer> tag. requirementStatusInSentence is the
// requirement's status inside the English sentence, after a label in the other languages.
export const en = {
  title: "Invitations",
  description: "Workforce requirements employers invited your company to, newest first. Open one to read it and accept or decline.",
  filterByStatus: "Filter by status",
  all: "All",
  noneWithStatus: (status: string) => `No invitations with the status ${status}`,
  showAll: "Show all invitations",
  noneYet: "No invitations yet",
  noneYetDescription:
    "Employers invite listed recruitment and staffing companies to their workforce requirements. Your owners and admins are told by email when one arrives.",
  pageGone: "That page no longer exists, so the newest invitations are shown.",
  shown: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "invitation", other: "invitations" })} shown`,
  shownMore: (count: number) =>
    `${formatCount(count, "en")} ${plural("en", count, { one: "invitation", other: "invitations" })} shown, more on the next page`,
  starts: (date: string) => `Starts <time>${date}</time>`,
  invited: (date: string) => `Invited <time>${date}</time>`,
  showMore: "Show more invitations",
  firstPage: "Back to the first page",
  metaTitle: "Invitation",
  invitedYourCompany: (employer: string, date: string) => `<employer>${employer}</employer> invited your company on <time>${date}</time>.`,
  status: "Status",
  answered: (date: string) => `Answered <time>${date}</time>`,
  nextSteps: {
    invited: "Read the requirement, then accept or decline the invitation. The employer sees your answer.",
    viewed: "Read the requirement, then accept or decline the invitation. The employer sees your answer.",
    accepted: "You accepted this invitation and the employer can see that. Send your response with your proposal.",
    declined: "You declined this invitation. The employer can see your answer and your reason.",
    responded: "You responded to this invitation. Open your response to read, change or withdraw it.",
    withdrawn: "The employer withdrew this invitation, so it can no longer be answered.",
    expired: "The requirement closed before the invitation was answered, so it expired.",
  },
  yourReason: (reason: string) => `Your reason: ${reason}`,
  requirementNotOpen: (status: string) => `The requirement is ${status} at the moment, so partners cannot respond to it now.`,
  requirementStatusInSentence: { draft: "draft", open: "open", paused: "paused", closed: "closed", filled: "filled" },
  changesTitle: "Changes since you were invited",
  changesIntro: "The employer's saved changes to this requirement since your company was invited, with the values before and after.",
  changesEmpty: "The employer has not changed the requirement since your company was invited.",
  theRequirement: "The requirement",
  closedNotice: "This invitation is closed, so only its title and the employer are shown.",
  backToInvitations: "Back to the invitations",
  respondMetaTitle: "Respond to an invitation",
  respondTitle: "Respond to this invitation",
  respondCrumb: "Respond",
};

export const invitationInboxMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./invitation-inbox.lt"),
  ar: () => import("./invitation-inbox.ar"),
  pl: () => import("./invitation-inbox.pl"),
  cs: () => import("./invitation-inbox.cs"),
  de: () => import("./invitation-inbox.de"),
});
