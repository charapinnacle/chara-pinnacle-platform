import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/vacancy-moderation.lt";
import ar from "#translations/admin/vacancy-moderation.ar";
import pl from "#translations/admin/vacancy-moderation.pl";
import cs from "#translations/admin/vacancy-moderation.cs";
import de from "#translations/admin/vacancy-moderation.de";

// Hiding and unhiding a vacancy in the admin console: the search, the page of one vacancy, the dialog and its refusals,
// and the names of the vacancy statuses the console shows.
export const en = {
  title: "Vacancy moderation",
  intro: "Find a vacancy to hide or unhide. Every decision needs a statement of reasons.",
  searchLabel: "Search vacancies",
  searchHint: "Part of the title, part of the name of the organisation, or the vacancy id.",
  noneFound: "No vacancies found",
  loadFailed: "The vacancies could not be loaded",
  resultsCaption: "Vacancies",
  resultColumns: ["Vacancy", "Organisation", "Status", "Visibility", "Created"],
  statuses: { draft: "Draft", open: "Open", paused: "Paused", closed: "Closed", filled: "Filled" },
  backToSearch: "Back to the vacancy search",
  vacancy: "Vacancy",
  vacancyNote: "As the employer wrote it. Applicants are not shown here.",
  details: {
    organisation: "Organisation",
    vacancyId: "Vacancy id",
    status: "Status",
    visibility: "Visibility",
    place: "Place",
    created: "Created",
    description: "Description",
  },
  history: "Moderation history",
  historyNote: "The latest 20 decisions, newest first.",
  neverHidden: "This vacancy was never hidden.",
  historyCaption: "Moderation history, newest first",
  historyColumns: ["Time", "Action", "Reasons"],
  historyActions: { job_hidden: "Hidden", job_unhidden: "Unhidden" },
  hiddenWithSuspension: "Hidden with the suspension",
  suspendedNote:
    "The organisation is suspended, so this vacancy is not public. It becomes visible again when the organisation is reinstated.",
  unhideNote: "It becomes public again if it is open. Its organisation is not emailed.",
  hideNote:
    "It leaves the public at once and takes no new applications. The owner and administrators of the organisation are emailed the reasons and how to appeal.",
  dialog: {
    hide: {
      open: "Hide this vacancy",
      title: "Hide a vacancy",
      confirm: "Hide vacancy",
      description: "Required, 10 to 2000 characters. The owner and administrators of the organisation are emailed the reasons.",
      done: "The vacancy is hidden",
    },
    unhide: {
      open: "Unhide this vacancy",
      title: "Unhide a vacancy",
      confirm: "Unhide vacancy",
      description: "Required, 10 to 2000 characters. It is written to the record. No email is sent.",
      done: "The vacancy is unhidden",
    },
  },
  notSaved: "The change was not saved",
  statement: "Statement of reasons",
  alreadyHidden: "This vacancy is already hidden.",
  notHidden: "This vacancy is not hidden.",
  hiddenWithOrganisation: "This vacancy is hidden with the suspension of its organisation.",
  reasonLength: "Give a reason of 10 to 2000 characters.",
};

export const vacancyModerationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./vacancy-moderation.lt"),
  ar: () => import("./vacancy-moderation.ar"),
  pl: () => import("./vacancy-moderation.pl"),
  cs: () => import("./vacancy-moderation.cs"),
  de: () => import("./vacancy-moderation.de"),
});
