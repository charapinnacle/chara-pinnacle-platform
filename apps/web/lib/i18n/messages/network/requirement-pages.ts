import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-pages.lt";
import ar from "#translations/network/requirement-pages.ar";
import pl from "#translations/network/requirement-pages.pl";
import cs from "#translations/network/requirement-pages.cs";
import de from "#translations/network/requirement-pages.de";

// The pages of an employer's workforce requirements (FR-M1 to FR-M3): the list, posting and editing one, one requirement
// and its suggested partners. Outside English the countries follow a colon, because their nouns change with the case.
export const en = {
  requirements: "Workforce requirements",
  requirement: "Workforce requirement",
  postRequirement: "Post workforce requirement",
  editRequirement: "Edit workforce requirement",
  listDescription: (name: string) => `${name}. Describe a need for a group of workers once; candidates do not apply to it.`,
  emptyTitle: "No workforce requirements yet",
  emptyCreate: "Post a requirement for a group of workers. It is saved as a draft and is not visible to partners.",
  emptyMember: "An owner or admin posts the workforce requirements of your company.",
  created: (date: string) => `Created ${date}`,
  editTitle: (title: string) => `Edit<sr> ${title}</sr>`,
  showMore: "Show more workforce requirements",
  backToNewest: "Back to the newest workforce requirements",
  newDescription: (name: string) => `${name}. The requirement is saved as a draft and is not visible to partners.`,
  moderationEffect: "It is not in the job order marketplace, and partners cannot respond or submit candidates to it",
  changeHistory: "Change history",
  historyIntro:
    "Each saved change since publication, with the values before and after. The partners you invited are told what changed.",
  historyEmpty: "No changes since publication.",
  editDescription: (title: string) => `${title}. Saving keeps the status.`,
  editDescriptionNotify: (title: string) =>
    `${title}. Saving keeps the status, and the partners you invited are told which fields changed.`,
  editCrumb: "Edit",
  hiddenNotice: "This workforce requirement was hidden by moderation, so it cannot be changed.",
  seeReasons: "See the reasons and how to appeal",
  cancelBack: "Cancel and go back to the workforce requirement",
  goBack: "Go back to the workforce requirement",
  findPartners: "Find partners for this requirement",
  findPartnersCrumb: "Find partners",
  partnersLead: (countries: string) =>
    `Listed partners that serve ${countries} and list at least one occupation of this requirement. They are ordered by the number of criteria they meet, then by how recently they updated their profile.`,
  notTold: "Partners are not told that they were suggested.",
  howOrdered: "How suggestions are ordered",
  notSuggested: "Partners are suggested for requirements that need partners and are not closed or filled.",
  backToRequirement: "Back to the requirement",
  tooManySearches: "Too many searches. Please wait a minute and try again.",
  draftPreview: "This requirement is a draft. These suggestions are a preview; publish the requirement to work with partners.",
};

export const requirementPageTexts = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-pages.lt"),
  ar: () => import("./requirement-pages.ar"),
  pl: () => import("./requirement-pages.pl"),
  cs: () => import("./requirement-pages.cs"),
  de: () => import("./requirement-pages.de"),
});
