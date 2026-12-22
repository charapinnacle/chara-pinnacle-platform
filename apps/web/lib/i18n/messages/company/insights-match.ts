import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/insights-match.lt";
import ar from "#translations/company/insights-match.ar";
import pl from "#translations/company/insights-match.pl";
import cs from "#translations/company/insights-match.cs";
import de from "#translations/company/insights-match.de";

// CHARA Match of an employer: the page, the summary of a run, the matches with why each matched and the refusals. The
// country, industry and occupation of a reason stand after a label in the languages whose nouns change with the case.
export const en = {
  intro:
    "Tell us what you need and see the workers and partner companies on the platform that fit it, and why. Matching uses the structured data of profiles and listings with documented rules, the same for every company.",
  runGone: "This match is no longer available. Matches are kept for 90 days; run it again below.",
  unavailableForOrg: "CHARA Match is not available for this organisation.",
  kindLabels: { worker: "Workers", recruitment_partner: "Recruitment partners", staffing_partner: "Staffing partners" },
  noMatches: { worker: "No workers matched", recruitment_partner: "No recruitment partners matched", staffing_partner: "No staffing partners matched" },
  disclaimer:
    "Matches are based on the profile data workers and companies entered. They are not a guarantee of availability or of a successful hire.",
  whyThisMatch: "Why this match",
  score: (score: number) => `Match score ${formatCount(score, "en")} of 100`,
  matches: "Matches",
  workersLater: "The worker profiles behind this count can be viewed once worker search is available on the platform.",
  unavailable: "These matches are not available for this organisation.",
  tryAnother: "Try another occupation, destination or recruitment type.",
  showMore: "Show more matches",
  backToFirst: "Back to the first page",
  networkTitle: "Potential workforce network",
  noWorkforce: "No workforce listed by these partners for the start date yet",
  workforceListed: (range: string) => `${range} workers listed as available by these partners`,
  sourceCountries: (names: string) => `Available source countries: ${names}`,
  noSourceCountries: "No source countries listed yet",
  viewMatches: "View matches",
  fewerMatchingWorkers: (threshold: number) => `Fewer than ${formatCount(threshold, "en")} matching workers`,
  matchingWorkers: (count: number) =>
    plural("en", count, { one: `${formatCount(count, "en")} matching worker`, other: `${formatCount(count, "en")} matching workers` }),
  recruitmentPartners: (count: number) =>
    `${formatCount(count, "en")} recruitment ${plural("en", count, { one: "partner", other: "partners" })}`,
  staffingPartners: (count: number) => `${formatCount(count, "en")} staffing ${plural("en", count, { one: "partner", other: "partners" })}`,
  points: (points: number) => plural("en", points, { one: `${formatCount(points, "en")} point`, other: `${formatCount(points, "en")} points` }),
  reasons: {
    worksAs: (occupation: string) => `Works as ${occupation}`,
    supplies: (occupation: string) => `Supplies ${occupation}`,
    mayWorkIn: (countries: string) => `May work in ${countries}`,
    wantsToWorkIn: (countries: string) => `Wants to work in ${countries}`,
    serves: (countries: string) => `Serves ${countries}`,
    sourcesFrom: (countries: string) => `Sources workers from ${countries}`,
    worksIn: (industry: string) => `Works in ${industry}`,
    workforceByStart: (range: string) => `${range} workers listed as available by the start date`,
    availableNow: "Available now",
    availableFrom: (date: string) => `Available from ${date}`,
  },
};

export const insightsMatchMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./insights-match.lt"),
  ar: () => import("./insights-match.ar"),
  pl: () => import("./insights-match.pl"),
  cs: () => import("./insights-match.cs"),
  de: () => import("./insights-match.de"),
});
