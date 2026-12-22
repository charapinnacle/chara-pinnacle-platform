import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-home.lt";
import ar from "#translations/company/org-home.ar";
import pl from "#translations/company/org-home.pl";
import cs from "#translations/company/org-home.cs";
import de from "#translations/company/org-home.de";

// The address of an organisation, which says when it is suspended, and the first steps on its dashboard.
export const en = {
  title: "Organisation",
  suspendedTitle: "This organisation is suspended",
  suspendedDescription:
    "Its vacancies, applicants and billing are not available. See the email we sent the owner and administrators for the reasons and how to respond.",
  getSetUp: "Get set up",
  doneOf: (done: number, total: number) => `${formatCount(done, "en")} of ${formatCount(total, "en")} done`,
  firstStepsDone: "First steps done",
  doneSr: " (done)",
  createOrganisation: "Create your organisation",
  twoStep: "Set up two-step verification",
  publishVacancy: "Publish your first vacancy",
  inviteMember: "Invite a team member",
  choosePlan: "Choose a plan",
};

export const orgHomeMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-home.lt"),
  ar: () => import("./org-home.ar"),
  pl: () => import("./org-home.pl"),
  cs: () => import("./org-home.cs"),
  de: () => import("./org-home.de"),
});
