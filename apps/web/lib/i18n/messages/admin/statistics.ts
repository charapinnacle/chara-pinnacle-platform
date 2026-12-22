import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/statistics.lt";
import ar from "#translations/admin/statistics.ar";
import pl from "#translations/admin/statistics.pl";
import cs from "#translations/admin/statistics.cs";
import de from "#translations/admin/statistics.de";

// The statistics page of the console: its range form, the applications by stage and the partner searches.
export const en = {
  title: "Statistics",
  intro: "Applications by stage, counted only. The days are in UTC, both included, at most 366.",
  introWithPartners: "Applications by stage, partner searches and the partner network, counted only. The days are in UTC, both included, at most 366.",
  from: "From",
  to: "To",
  show: "Show",
  partnerSearches: "Partner searches",
  partnerNetwork: "Partner network",
  partnerNetworkIntro:
    "Partner organisations, their review and moderation, searches, saves and follows per period, with their own range and period. A value below the privacy threshold is not shown.",
  stages: {
    caption: (from: string, to: string) => `Applications created from ${from} to ${to}`,
    stage: "Stage",
    applications: "Applications",
    allStages: "All stages",
  },
  searches: {
    kinds: {
      recruitment: "Recruitment partner searches",
      staffing: "Staffing partner searches",
      available_workforce: "Available workforce searches",
      employers: "Find Employers searches",
    },
    caption: (label: string, from: string, to: string) => `${label} from ${from} to ${to}`,
    zeroCaption: (label: string, from: string, to: string) => `${label} without results by destination from ${from} to ${to}`,
    searches: "Searches",
    count: "Count",
    share: "Share",
    withResults: "With at least one result",
    withoutResults: "Without results",
    all: "All searches",
    destination: "Destination",
    searchesWithoutResults: "Searches without results",
    noDestination: (min: number) => `No destination has ${min} or more searches without results.`,
  },
};

export const statisticsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./statistics.lt"),
  ar: () => import("./statistics.ar"),
  pl: () => import("./statistics.pl"),
  cs: () => import("./statistics.cs"),
  de: () => import("./statistics.de"),
});
