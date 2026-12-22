import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/applications.lt";
import ar from "#translations/worker/applications.ar";
import pl from "#translations/worker/applications.pl";
import cs from "#translations/worker/applications.cs";
import de from "#translations/worker/applications.de";

// The candidate's applications: the list, the page of one application with what usually happens next at its stage (at
// most 200 characters each; a decline says "not selected", never "rejected"), the timeline, and the heading of the apply
// page.
export const en = {
  list: {
    title: "My applications",
    description: "The vacancies you applied to, with the latest change first.",
    emptyTitle: "You have not applied to any vacancy yet",
    emptyDescription: "Applications you send appear here with their stage.",
    findVacancies: "Find vacancies",
    noMoreOnPage: "No more applications on this page",
    backToFirstPage: "Back to the first page",
    noneInStage: "No applications in this stage",
    clearFilter: "Clear filter",
    appliedOn: (date: string) => `Applied <time>${date}</time>`,
    lastUpdate: (date: string) => `Last update <time>${date}</time>`,
    pagination: "Pagination",
    previousPage: "Previous page",
    page: (page: number) => `Page ${page}`,
    nextPage: "Next page",
  },
  detail: {
    title: "Application",
    alreadyApplied: "You already applied to this vacancy. Here is your application.",
    stage: "Stage",
    applied: "Applied",
    nextHeading: "What usually happens next",
    viewVacancy: "View the vacancy",
    coverNote: "Your cover note",
    timeline: "Timeline",
    nextSteps: {
      applied: "The employer has received your application. Employers usually open new applications first, so yours should be looked at soon.",
      viewed: "The employer has opened your application. They may add you to a shortlist, invite you to an interview or decide not to continue.",
      shortlisted: "The employer has put you on their shortlist. They usually get in touch to arrange an interview or to ask for more information.",
      interview: "The employer wants to speak with you. Watch your email for the date and time, and prepare any questions you have for them.",
      offer: "The employer has made you an offer. Read it carefully and ask about anything that is unclear before you accept.",
      hired: "You have been hired for this vacancy. The employer will tell you about the next steps, such as paperwork and your start date.",
      rejected: "You were not selected for this vacancy. This does not affect your other applications, and you can still apply to other vacancies.",
      withdrawn: "You withdrew this application. The employer no longer has access to the shared documents.",
    },
    actors: { you: "By you", employer: "By the employer", system: "Automatic" },
    notes: { you: "Your note", employer: "Message from the employer", system: "Note" },
  },
  apply: {
    title: "Apply",
    applyFor: (title: string) => `Apply for ${title}`,
    completePassport: "Complete your passport before you apply",
  },
};

export const applicationsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./applications.lt"),
  ar: () => import("./applications.ar"),
  pl: () => import("./applications.pl"),
  cs: () => import("./applications.cs"),
  de: () => import("./applications.de"),
});
