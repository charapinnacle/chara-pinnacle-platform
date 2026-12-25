import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/users.lt";
import ar from "#translations/admin/users.ar";
import pl from "#translations/admin/users.pl";
import cs from "#translations/admin/users.cs";
import de from "#translations/admin/users.de";

// The users of the admin console: the list of every account, the search and the page of one user.
export const en = {
  title: "Users",
  userTitle: "User",
  allUsers: "All users",
  allUsersNote: "Newest first. Workers are shown by email: their names stay private.",
  noUsers: "No users yet.",
  listColumns: ["Account", "Type", "Companies", "Status", "Joined", "Last sign-in"],
  kinds: { worker: "Worker", company: "Company" },
  notChosen: "Not chosen",
  none: "None",
  never: "Never",
  firstPage: "First page",
  nextPage: "Next page",
  searchLabel: "Search users",
  searchHint: "Part of the display name, the whole email address or the user id.",
  noneFound: "No users found",
  loadFailed: "The users could not be loaded",
  resultsCaption: "Users",
  resultColumns: ["User", "Email", "Account", "Status", "Created"],
  backToSearch: "Back to the user search",
  account: "Account",
  details: {
    email: "Email",
    userId: "User id",
    accountKind: "Account kind",
    status: "Status",
    created: "Created",
    applicationsSubmitted: "Applications submitted",
    vacanciesCreated: "Vacancies created",
  },
  viewKinds: { company: "Employer", worker: "Candidate" },
  notChosenYet: "Not chosen yet",
  organisations: "Organisations",
  noOrganisation: "This user belongs to no organisation.",
  reinstate: "Reinstate this account",
  suspend: "Suspend this account",
  reinstateNote: "The person can sign in again with a new session.",
  suspendNote: "The person is signed out, cannot sign in and is emailed the reasons.",
  resetMfa: "Reset two-step verification of this user",
};

export const usersMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./users.lt"),
  ar: () => import("./users.ar"),
  pl: () => import("./users.pl"),
  cs: () => import("./users.cs"),
  de: () => import("./users.de"),
});
