import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/saved.lt";
import ar from "#translations/worker/saved.ar";
import pl from "#translations/worker/saved.pl";
import cs from "#translations/worker/saved.cs";
import de from "#translations/worker/saved.de";

// The candidate's saved vacancies: the page and its list. The <sr> part of a button names its vacancy for a screen reader.
export const en = {
  title: "Saved vacancies",
  description:
    "Your shortlist, newest first. A vacancy that is no longer open is flagged here and is removed from the list some time after it closed.",
  notRemoved: "The vacancy was not removed",
  removed: "Vacancy removed from your saved list",
  open: "Open",
  noLongerOpen: "No longer open",
  applied: "Applied",
  unavailable: "This vacancy is no longer available",
  savedOn: (date: string) => `Saved <time>${date}</time>`,
  viewApplication: (title: string) => `View your application<sr> for ${title}</sr>`,
  quickApply: (title: string) => `Quick apply<sr> for ${title}</sr>`,
  unsave: (title: string) => `Unsave<sr> vacancy: ${title}</sr>`,
  noLongerAvailable: "no longer available",
  noMoreOnPage: "No more saved vacancies on this page",
  backToFirstPage: "Back to the first page",
  emptyTitle: "No saved vacancies yet",
  emptyDescription: "Save a vacancy to keep it here.",
  findJobs: "Find jobs",
  nextPage: "Next page",
};

export const savedMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./saved.lt"),
  ar: () => import("./saved.ar"),
  pl: () => import("./saved.pl"),
  cs: () => import("./saved.cs"),
  de: () => import("./saved.de"),
});
