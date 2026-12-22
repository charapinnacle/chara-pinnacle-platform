import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-suggestions";

export default {
  criteria: {
    industry: { met: "Působí ve vašem odvětví", notMet: "Neuvádí vaše odvětví" },
    recruitment_type: {
      met: "Nabízí typ náboru, který potřebujete",
      notMet: "Nenabízí typ náboru, který potřebujete",
    },
    capacity: {
      met: "Aktuální záznamy pokrývají potřebný počet pracovníků pro každou profesi",
      notMet: "Aktuální záznamy nepokrývají potřebný počet pracovníků pro každou profesi",
    },
    available_before_start: {
      met: "Do vašeho data nástupu je pro každou profesi k dispozici dost pracovníků",
      notMet: "Do vašeho data nástupu není pro každou profesi k dispozici dost pracovníků",
    },
  },
  noSuggestions: {
    none: (countries: string) => `Zatím žádní partneři v katalogu neobsluhují tyto profese. Cílové země: ${countries}`,
    recruitment: (countries: string) => `Zatím žádní náboroví partneři v katalogu neobsluhují tyto profese. Cílové země: ${countries}`,
    staffing: (countries: string) =>
      `Zatím žádní partneři pro agenturní zaměstnávání v katalogu neobsluhují tyto profese. Cílové země: ${countries}`,
    both: (countries: string) =>
      `Zatím žádní náboroví partneři ani partneři pro agenturní zaměstnávání v katalogu neobsluhují tyto profese. Cílové země: ${countries}`,
  },
  serves: (countries: string) => `Obsluhované země: ${countries}`,
  recruits: (occupations: string) => `Nabírá pro profese: ${occupations}`,
  supplies: (occupations: string) => `Dodává pracovníky pro profese: ${occupations}`,
  availableFrom: (available: string, date: string) => `K dispozici: ${available} od ${date}`,
  occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} od ${date}`,
  noListing: (occupations: string) => `bez záznamu: ${occupations}`,
  separator: ". ",
  coverageSeparator: "; ",
  kinds: {
    staffing: "Agentura práce",
    recruitmentAlsoStaffing: "Náborová společnost, nabízí i agenturní zaměstnávání",
    recruitment: "Náborová společnost",
  },
  count: (count: number) => `Navržení partneři: ${formatCount(count, "cs")}.`,
  countMore: (count: number) =>
    `Navržení partneři: ${formatCount(count, "cs")}. Hodí se i další partneři; ostatní hledejte v katalozích.`,
  planDisclosure:
    "Za vyšší pozici nikdo nemůže zaplatit. Záznamy o dostupnosti, které používají kritéria kapacity a data nástupu, může partner přidávat jen v rámci limitu svého tarifu.",
  criteriaMet: "Splněná kritéria",
  criteriaNotMet: "Nesplněná kritéria",
  criteriaMetBy: (name: string) => `Kritéria, která splňuje ${name}`,
  criteriaNotMetBy: (name: string) => `Kritéria, která nesplňuje ${name}`,
  availabilityConfirmed: (date: string) => `Dostupnost potvrzena <time>${date}</time>`,
  emptyDescription: "Hledejte partnery v katalozích, nebo se vraťte později.",
  recruitmentPartners: "Náboroví partneři",
  staffingPartners: "Partneři pro agenturní zaměstnávání",
  suggestedPartners: "Navržení partneři",
} satisfies Translation<typeof en>;
