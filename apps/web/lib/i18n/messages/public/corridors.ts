import { defineMessages, plural } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import lt from "#translations/public/corridors.lt";
import ar from "#translations/public/corridors.ar";
import pl from "#translations/public/corridors.pl";
import cs from "#translations/public/corridors.cs";
import de from "#translations/public/corridors.de";

// The workforce corridors, a corridor and the network of a destination (brief sections 18 and 19). The threshold is a
// count the database gives (at least 5). In Lithuanian, Polish, Czech and German a country stands alone after a label or
// a dash; the countries come in the page's language from the page.
export const en = {
  workersAvailable: "Workers available",
  recruitmentPartners: "Recruitment partners",
  staffingPartners: "Staffing partners",
  signInToSee: "Sign in to see available workers",
  fewerThan: (min: number) => `Fewer than ${min}`,
  notShownYet: "Not shown yet",
  figuresAsOf: (date: string) => `Figures as of ${date}.`,
  seeNetwork: (country: string) => `See the workforce network for ${country}`,
  to: "to",
  pair: (source: string, destination: string) => `${source} to ${destination}`,
  index: {
    title: "Workforce corridors",
    lead: "Where listed recruitment and staffing partners source workers from, and the countries they recruit for. Every figure comes from the partners' own profiles and listings.",
    threshold: (min: number) =>
      `A corridor is listed once ${min} or more partners work in it. Counts below ${min} are shown as “Fewer than ${min}”, and workers available is a range, shown to signed-in users once ${min} or more partners list workers in the corridor.`,
    filter: "Filter corridors",
    destinationCountry: "Destination country",
    allDestinations: "All destinations",
    sourceCountry: "Source country",
    allSources: "All source countries",
    applyFilters: "Apply filters",
    noMatchTitle: "No corridors match these countries",
    noneTitle: "No corridors to show yet",
    noMatchText: "Try another country, or show every corridor.",
    noneText: (min: number) => `A corridor is shown once ${min} or more listed partners work in it.`,
    showEvery: "Show every corridor",
    corridors: "Corridors",
  },
  corridor: {
    description: (source: string, destination: string) =>
      `Recruitment and staffing partners that source workers from ${source} for employers in ${destination}.`,
    figures: "Corridor figures",
    industries: "Industries",
    suppressed: (min: number) => `Fewer than ${min} listed partners work in this corridor, so its figures are not shown yet.`,
    seeRecruitment: "See recruitment partners",
    seeStaffing: "See staffing partners",
    footnote: (min: number) =>
      `Counts below ${min} are shown as “Fewer than ${min}”. Workers available is a range of the listings partners confirmed recently, shown to signed-in users once ${min} or more partners list workers here.`,
  },
  network: {
    breadcrumb: (country: string) => `Network for ${country}`,
    title: (country: string) => `Workforce network for ${country}`,
    description: (country: string) => `Recruitment and staffing partners that serve employers in ${country}, by industry and occupation.`,
    emptyTitle: (country: string) => `No network to show for ${country} yet`,
    emptyText: (min: number) => `An industry is shown once ${min} or more listed partners serve it here.`,
    seeAll: "See all corridors",
    occupationsIn: (industry: string) => `Occupations in ${industry}`,
    recruitmentBySource: "Recruitment companies by the country they source workers from",
    staffingByBase: "Staffing companies by the country they are based in",
    countryCompanies: (country: string, count: number) =>
      `${country}: ${formatCount(count, "en")} ${plural("en", count, { one: "company", other: "companies" })}`,
    noCountry: (min: number) => `No country with ${min} or more companies yet`,
    footnote: (min: number) =>
      `Counts below ${min} are shown as “Fewer than ${min}”, and industries, occupations and countries with fewer than ${min} partners are not listed. Workers available are shown to signed-in users. An interactive map of the network comes later.`,
  },
};

export const corridorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./corridors.lt"),
  ar: () => import("./corridors.ar"),
  pl: () => import("./corridors.pl"),
  cs: () => import("./corridors.cs"),
  de: () => import("./corridors.de"),
});
