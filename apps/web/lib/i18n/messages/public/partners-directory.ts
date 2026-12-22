import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/public/partners-directory.lt";
import ar from "#translations/public/partners-directory.ar";
import pl from "#translations/public/partners-directory.pl";
import cs from "#translations/public/partners-directory.cs";
import de from "#translations/public/partners-directory.de";

// The two partner directories: their headings, the result cards, the refusals of a search and the empty results. The
// names of the matched filters are lower case in English, as a result card lists them after "Matches:".
export const en = {
  recruitment: {
    title: "Find recruitment partners",
    lead: "Recruitment companies that recruit for your country and occupations. Results are ordered by the filters they match and by how recently they updated their profile; no company pays to rank higher.",
  },
  staffing: {
    title: "Find staffing partners",
    lead: "Staffing companies, and recruitment companies that also supply staff, for your markets, occupations and staffing types. Results are ordered by the filters they match and by how recently they updated their profile; no company pays to rank higher. Only availability confirmed in the last weeks is shown.",
  },
  howRanked: "How results are ranked",
  ignored: "Some search options were ignored",
  directoryNames: { recruitment: "Find Recruitment Partners", staffing: "Find Staffing Partners" },
  matchedFilters: {
    destination: "destination",
    occupation: "occupation",
    based_in: "based in",
    sources_from: "source country",
    industry: "industry",
    language: "language",
    recruitment_type: "recruitment type",
    staffing_type: "staffing type",
    workforce_size: "workforce size",
    capacity: "capacity",
    timeframe: "timeframe",
  },
  listSeparator: ", ",
  card: {
    alsoOffersStaffing: "Recruitment company, also offers staffing",
    basedIn: (country: string) => `Based in ${country}`,
    marketsServed: (countries: string) => `Markets served: ${countries}`,
    recruitsFor: (countries: string) => `Recruits for ${countries}`,
    staffingTypes: (types: string) => `Staffing types: ${types}`,
    mainOccupations: (occupations: string) => `Main occupations: ${occupations}`,
    signIn: "Sign in",
    toSeeWorkforceOf: (name: string) => ` to see the available workforce of ${name}`,
    toSeeWorkforce: " to see the available workforce",
    workforceOf: (name: string) => `Available workforce of ${name}`,
    workforceLine: (occupation: string, available: string, date: string) => `${occupation}: ${available} available, confirmed <time>${date}</time>`,
    capacityConfirmed: (date: string) => `Capacity confirmed <time>${date}</time>`,
    matches: (filters: string) => `Matches: ${filters}`,
    signInToContact: "Sign in to contact",
    signInToContactName: (name: string) => ` ${name}`,
  },
  rateLimited: "Too many searches. Please wait a minute and try again.",
  advanced: {
    signInTitle: "Sign in to filter by workforce capacity.",
    signInStaffing: "Capacity and availability are shown to signed-in companies only.",
    signInRecruitment: "Capacity, availability and several source countries at once are for signed-in companies only.",
    signIn: "Sign in",
    searchWithout: "Search without them",
    planTitle: "These filters need a plan with advanced partner search.",
    planStaffing: "Capacity and availability are not in your plan.",
    planRecruitment: "Capacity, availability and several source countries at once are not in your plan.",
  },
  empty: {
    noMatch: { recruitment: "No recruitment partners match your search", staffing: "No staffing partners match your search" },
    noneListed: { recruitment: "No recruitment partners are listed yet", staffing: "No staffing partners are listed yet" },
    tryFewer: "Try fewer filters or another destination.",
    checkBack: "Check back soon.",
    clearFilters: "Clear filters",
  },
  shown: {
    recruitment: (count: number) => `${count} recruitment ${plural("en", count, { one: "partner", other: "partners" })} shown`,
    staffing: (count: number) => `${count} staffing ${plural("en", count, { one: "partner", other: "partners" })} shown`,
  },
  shownWithMore: {
    recruitment: (count: number) =>
      `${count} recruitment ${plural("en", count, { one: "partner", other: "partners" })} shown, more on the next page`,
    staffing: (count: number) => `${count} staffing ${plural("en", count, { one: "partner", other: "partners" })} shown, more on the next page`,
  },
  showMore: "Show more partners",
  backToFirst: "Back to the first page",
};

export const partnersDirectoryMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partners-directory.lt"),
  ar: () => import("./partners-directory.ar"),
  pl: () => import("./partners-directory.pl"),
  cs: () => import("./partners-directory.cs"),
  de: () => import("./partners-directory.de"),
});
