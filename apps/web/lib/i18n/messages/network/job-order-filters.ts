import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/job-order-filters.lt";
import ar from "#translations/network/job-order-filters.ar";
import pl from "#translations/network/job-order-filters.pl";
import cs from "#translations/network/job-order-filters.cs";
import de from "#translations/network/job-order-filters.de";

// The filters of the job order marketplace: the controls of the form, and what a value of the form or the address that
// does not parse is told.
export const en = {
  errors: {
    workers: (max: number) => `Enter a number of workers from 1 to ${formatCount(max, "en")}.`,
    date: "Enter a date as YYYY-MM-DD.",
    workersOrder: "The minimum number of workers cannot be higher than the maximum.",
    startOrder: "The earliest start date cannot be after the latest start date.",
    cursor: "The page link is not valid, so the first page is shown.",
    destination: "Select a destination country from the list.",
    source: "Select a source country from the list.",
    occupation: "Select an occupation from the list.",
    industry: "Select an industry from the list.",
    recruitment: "Select local or international recruitment.",
  },
  filterJobOrders: "Filter job orders",
  destinationCountry: "Destination country",
  anyDestination: "Any destination",
  noMatchingCountry: "No matching country",
  occupation: "Occupation",
  anyOccupation: "Any occupation",
  noMatchingOccupation: "No matching occupation",
  sourceCountry: "Source country",
  anySourceCountry: "Any source country",
  filtering: "Filtering...",
  showJobOrders: "Show job orders",
  moreFilters: "More filters",
  industry: "Industry",
  anyIndustry: "Any industry",
  recruitmentType: "Recruitment type",
  localAndInternational: "Local and international",
  local: "Local",
  international: "International",
  workersAtLeast: "Workers, at least",
  workersAtMost: "Workers, at most",
  startsOnOrAfter: "Starts on or after",
  startsOnOrBefore: "Starts on or before",
};

export const jobOrderFilterMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./job-order-filters.lt"),
  ar: () => import("./job-order-filters.ar"),
  pl: () => import("./job-order-filters.pl"),
  cs: () => import("./job-order-filters.cs"),
  de: () => import("./job-order-filters.de"),
});
