import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/jobs-pages.lt";
import ar from "#translations/company/jobs-pages.ar";
import pl from "#translations/company/jobs-pages.pl";
import cs from "#translations/company/jobs-pages.cs";
import de from "#translations/company/jobs-pages.de";

// The employer's vacancy pages: the list, a vacancy, its edit page, its preview and the new-vacancy page.
export const en = {
  vacancies: "Vacancies",
  vacancy: "Vacancy",
  newVacancy: "New vacancy",
  editVacancy: "Edit vacancy",
  preview: "Preview",
  edit: "Edit",
  createVacancy: "Create vacancy",
  noStatus: {
    draft: "No draft vacancies",
    open: "No open vacancies",
    paused: "No paused vacancies",
    closed: "No closed vacancies",
    filled: "No filled vacancies",
  },
  showAll: "Show all vacancies",
  noneYet: "No vacancies yet",
  noneYetManager: "Create the first vacancy as a draft and preview it before it goes public.",
  noneYetMember: "An owner or admin creates the vacancies of your company.",
  howToAppeal: "How to appeal",
  showMore: "Show more vacancies",
  backToNewest: "Back to the newest vacancies",
  hidden: "Our moderators hid this vacancy, so it is not public. The owner and the administrators were emailed the reasons.",
  appealRoute: "To appeal, follow the route on the <link>Complaints and Dispute Process</link> page.",
  seeDecision: "See the decision and appeal",
  editTheVacancy: "Edit the vacancy",
  applicants: "Applicants",
  previewAsCandidates: "Preview as candidates see it",
  editDescription: (title: string, status: string) => `${title}. Status: ${status}. Saving keeps the status.`,
  editDescriptionPublic: (title: string, status: string) =>
    `${title}. Status: ${status}. Saving keeps the status, and the public page shows the changes at once.`,
  filledFinal: "This vacancy is filled. A filled vacancy is final, so it can no longer be changed.",
  hiddenEdit:
    "Our moderators hid this vacancy. Saving your changes does not make it public again; to appeal, follow the route on the <link>Complaints and Dispute Process</link> page.",
  hiddenEditDecision: "Our moderators hid this vacancy. Saving your changes does not make it public again; to appeal, <link>see the decision and appeal</link>.",
  cancelBack: "Cancel and go back to the vacancy",
  goBack: "Go back to the vacancy",
  previewNotPublic: "Preview - not public",
  newDescription: (name: string) => `${name}. The vacancy is saved as a draft and is not public.`,
};

export const jobPagesMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-pages.lt"),
  ar: () => import("./jobs-pages.ar"),
  pl: () => import("./jobs-pages.pl"),
  cs: () => import("./jobs-pages.cs"),
  de: () => import("./jobs-pages.de"),
});
