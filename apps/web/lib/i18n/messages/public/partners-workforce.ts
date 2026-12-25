import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/public/partners-workforce.lt";
import ar from "#translations/public/partners-workforce.ar";
import pl from "#translations/public/partners-workforce.pl";
import cs from "#translations/public/partners-workforce.cs";
import de from "#translations/public/partners-workforce.de";

// The Available workforce search of an employer on the partner directories, with the refusals of its fields.
export const en = {
  failureTitle: "The available workforce could not be searched",
  heading: "Available workforce",
  intro:
    "Who can supply your workers in time. Only listings confirmed recently count; monthly capacity counts pro rata. Partners who have all the workers available now come first, then the most recently confirmed.",
  formLabel: "Search available workforce",
  occupation: "Occupation",
  chooseOccupation: "Choose an occupation",
  noMatchingOccupation: "No matching occupation",
  destination: "Destination",
  chooseCountry: "Choose a country",
  noMatchingCountry: "No matching country",
  workersNeeded: "Workers needed",
  withinDays: "Within (days)",
  searching: "Searching...",
  search: "Search available workforce",
  notInPlan: "The available workforce search needs a paid employer plan.",
  rateLimited: "Too many searches. Please wait a minute and try again.",
  noPartner: (days: number) => `No partner can supply this within ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })}`,
  tryLonger: "Try a longer timeframe or fewer workers.",
  canSupply: (count: number) => `${count} ${plural("en", count, { one: "partner can", other: "partners can" })} supply this`,
  canSupplyMore: (count: number) => `${count} ${plural("en", count, { one: "partner can", other: "partners can" })} supply this, more on request`,
  listLabel: "Partners with available workforce",
  showMore: "Show more partners",
  supplierLine: (now: string, supply: string) => `${now} available now, ${supply} within the timeframe`,
  listingFrom: (country: string, available: string, monthly: string, date: string) =>
    `${country}: ${available} available, ${monthly} per month, from ${date}.`,
  listingNow: (country: string, available: string, monthly: string) => `${country}: ${available} available, ${monthly} per month, available now.`,
  errors: {
    occupation: "Select an occupation from the list.",
    destination: "Select a destination country from the list.",
    workers: "Enter a number of workers from 1 to 100,000.",
    withinDays: "Enter a number of days from 1 to 365.",
  },
};

export const partnersWorkforceMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partners-workforce.lt"),
  ar: () => import("./partners-workforce.ar"),
  pl: () => import("./partners-workforce.pl"),
  cs: () => import("./partners-workforce.cs"),
  de: () => import("./partners-workforce.de"),
});
