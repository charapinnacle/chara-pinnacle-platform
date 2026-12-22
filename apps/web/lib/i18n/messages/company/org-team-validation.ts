import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/org-team-validation.lt";
import ar from "#translations/company/org-team-validation.ar";
import pl from "#translations/company/org-team-validation.pl";
import cs from "#translations/company/org-team-validation.cs";
import de from "#translations/company/org-team-validation.de";

// The refusals of the team forms and of the invitations: who may join which team, and the plan's team size. An invitation
// account is named as the object of "create" ("Create an employer account"), in the case that verb takes.
export const en = {
  invitationAccounts: { employer: "an employer account", recruitment_company: "a recruitment company account", staffing_company: "a staffing company account" },
  companyTypeCannotJoin: "This invitation is for a different type of company account than yours. Use a different email address.",
  workerCannotJoin: {
    employer: "This invitation can only be accepted by an employer account. Use a different email address.",
    recruitment_company: "This invitation can only be accepted by a recruitment company account. Use a different email address.",
    staffing_company: "This invitation can only be accepted by a staffing company account. Use a different email address.",
  },
  chooseRole: "Choose a role.",
  chooseOwner: "Choose who becomes the owner.",
  memberLimit: (limit: number) =>
    `Your plan allows ${limit} team ${plural("en", limit, { one: "member", other: "members" })}. Upgrade to invite more.`,
  memberLimitReached: "Your plan's team-member limit is reached. Upgrade to invite more.",
};

export const orgTeamValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-team-validation.lt"),
  ar: () => import("./org-team-validation.ar"),
  pl: () => import("./org-team-validation.pl"),
  cs: () => import("./org-team-validation.cs"),
  de: () => import("./org-team-validation.de"),
});
