import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/find-employers-search.lt";
import ar from "#translations/network/find-employers-search.ar";
import pl from "#translations/network/find-employers-search.pl";
import cs from "#translations/network/find-employers-search.cs";
import de from "#translations/network/find-employers-search.de";

// The filters of Find Employers, in the form and in the address, Save search and Delete of a saved search.
export const en = {
  filterEmployers: "Filter employers",
  destination: "Destination country",
  anyDestination: "Any destination",
  noCountry: "No matching country",
  industry: "Industry",
  anyIndustry: "Any industry",
  occupation: "Occupation",
  anyOccupation: "Any occupation",
  noOccupation: "No matching occupation",
  minWorkers: "Workers needed, at least",
  availableOnProfessional: "Available on Professional.",
  seePlans: "See plans",
  searching: "Searching...",
  showEmployers: "Show employers",
  saveSearch: "Save search",
  notSaved: "The search was not saved",
  saved: "Search saved",
  notDeleted: "The saved search was not deleted",
  deleteLabel: (label: string) => `Delete saved search: ${label}`,
  deleted: "Saved search deleted",
  delete: "Delete",
  errors: {
    destination: "Select a destination country from the list.",
    industry: "Select an industry from the list.",
    occupation: "Select an occupation from the list.",
    workers: "Enter a number of workers from 1 to 100,000.",
    cursor: "The page link is not valid, so the first page is shown.",
  },
};

export const findEmployersSearchMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-employers-search.lt"),
  ar: () => import("./find-employers-search.ar"),
  pl: () => import("./find-employers-search.pl"),
  cs: () => import("./find-employers-search.cs"),
  de: () => import("./find-employers-search.de"),
});
