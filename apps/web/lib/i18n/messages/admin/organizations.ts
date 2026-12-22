import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/organizations.lt";
import ar from "#translations/admin/organizations.ar";
import pl from "#translations/admin/organizations.pl";
import cs from "#translations/admin/organizations.cs";
import de from "#translations/admin/organizations.de";

// The organisations of the admin console: the search and the page of one organisation with its members, vacancies,
// partner profile and standing.
export const en = {
  title: "Organisations",
  organisation: "Organisation",
  searchLabel: "Search organisations",
  searchHint: "Part of the display name, the legal name or the address name, or the organisation id.",
  noneFound: "No organisations found",
  loadFailed: "The organisations could not be loaded",
  resultsCaption: "Organisations",
  resultColumns: ["Organisation", "Legal name", "Address name", "Status"],
  backToSearch: "Back to the organisation search",
  details: { legalName: "Legal name", addressName: "Address name", organisationId: "Organisation id", status: "Status" },
  members: "Members",
  memberColumns: ["Member", "Role", "Joined"],
  notAccepted: "Not accepted yet",
  vacancies: "Vacancies",
  vacanciesNote: "The latest 100. Applicants are not shown here.",
  noVacancies: "This organisation has no vacancies.",
  vacancyColumns: ["Vacancy", "Status", "Visibility"],
  partnerProfile: "Partner profile",
  partnerProfileNote:
    "Hiding the profile takes it, its listings and its directory entries out of the public. The owner and administrators are emailed the reasons.",
  visibility: "Visibility",
  reinstate: "Reinstate this organisation",
  suspend: "Suspend this organisation",
  reinstateNote:
    "Its vacancies and partner profile come back, except any that were hidden on their own. The owner and administrators are emailed.",
  suspendNote:
    "Its visible vacancies and partner profile leave the public, its members are signed out and its owner and administrators are emailed the reasons. The subscription is left as it is.",
};

export const organizationsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./organizations.lt"),
  ar: () => import("./organizations.ar"),
  pl: () => import("./organizations.pl"),
  cs: () => import("./organizations.cs"),
  de: () => import("./organizations.de"),
});
