import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/public/jobs-search.lt";
import ar from "#translations/public/jobs-search.ar";
import pl from "#translations/public/jobs-search.pl";
import cs from "#translations/public/jobs-search.cs";
import de from "#translations/public/jobs-search.de";

const B = BRAND_NAME;

// Find jobs, its results and filter chips, the pages of one place or occupation (browse) and the links under a vacancy.
// Outside English a country or an occupation is never inside a sentence: the headings name them as a label.
export const en = {
  title: "Find your next opportunity",
  ignored: "Some search options were ignored",
  activeFilters: "Active filters",
  removeFilter: "Remove filter",
  chips: {
    keyword: (value: string) => `Keyword: ${value}`,
    country: (name: string) => `Country: ${name}`,
    city: (name: string) => `City: ${name}`,
    employer: (name: string) => `Employer: ${name}`,
    experience: (years: number) => `My experience: ${years} ${plural("en", years, { one: "year", other: "years" })}`,
    occupation: (name: string) => `Occupation: ${name}`,
    industry: (name: string) => `Industry: ${name}`,
    employmentType: (type: string) => `Employment type: ${type}`,
    recruitment: (value: string) => `Recruitment: ${value}`,
    minimumSalary: (amount: string, currency: string, period: string) => `Minimum salary: ${amount} ${currency} ${period}`,
    accommodation: "Accommodation provided",
    visaSupport: "Visa support offered",
  },
  results: {
    noMatch: "No vacancies match your search",
    noneYet: "There are no open vacancies yet",
    tryFewer: "Try fewer filters or a different keyword.",
    checkBack: "Check back soon.",
    clearFilters: "Clear filters",
    shown: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "vacancy", other: "vacancies" })} shown`,
    shownWithMore: (count: number) =>
      `${formatCount(count, "en")} ${plural("en", count, { one: "vacancy", other: "vacancies" })} shown, more on the next page`,
    posted: (date: string) => `Posted <time>${date}</time>`,
    viewApplication: "View application",
    viewApplicationOf: (title: string) => `View application: ${title}`,
    showMore: "Show more vacancies",
    firstPage: "Back to the first page",
  },
  heading: {
    place: (place: string) => `Jobs in ${place}`,
    occupationInPlace: (occupation: string, place: string) => `${occupation} jobs in ${place}`,
  },
  browse: {
    openVacancies: (count: number) =>
      `${formatCount(count, "en")} open ${plural("en", count, { one: "vacancy", other: "vacancies" })} from employers on ${B}.`,
    alsoSearchedAs: (words: string) => `Also searched as ${words}.`,
    relatedSearches: "Related searches",
    moreFilters: "Search with more filters",
  },
  vacancy: {
    moreVacancies: "More vacancies",
    report: "Report",
    reportVacancy: "Report this vacancy",
    reportCompany: "Report this company",
    notAvailable: "Vacancy not available",
    noLongerAvailable: "This vacancy is no longer available",
  },
};

export const jobSearchMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-search.lt"),
  ar: () => import("./jobs-search.ar"),
  pl: () => import("./jobs-search.pl"),
  cs: () => import("./jobs-search.cs"),
  de: () => import("./jobs-search.de"),
});
