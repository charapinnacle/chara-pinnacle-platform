import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search";

const B = BRAND_NAME;

export default {
  title: "Najděte svou další příležitost",
  ignored: "Některé možnosti hledání byly ignorovány",
  activeFilters: "Aktivní filtry",
  removeFilter: "Odebrat filtr",
  chips: {
    keyword: (value: string) => `Klíčové slovo: ${value}`,
    country: (name: string) => `Země: ${name}`,
    city: (name: string) => `Město: ${name}`,
    employer: (name: string) => `Zaměstnavatel: ${name}`,
    experience: (years: number) =>
      `Moje praxe: ${years} ${plural("cs", years, { one: "rok", few: "roky", many: "roku", other: "let" })}`,
    occupation: (name: string) => `Profese: ${name}`,
    industry: (name: string) => `Odvětví: ${name}`,
    employmentType: (type: string) => `Typ úvazku: ${type}`,
    recruitment: (value: string) => `Nábor: ${value}`,
    minimumSalary: (amount: string, currency: string, period: string) => `Minimální mzda: ${amount} ${currency} ${period}`,
    accommodation: "Zajištěné ubytování",
    visaSupport: "Podpora s vízem",
  },
  results: {
    noMatch: "Vašemu hledání neodpovídá žádná nabídka práce",
    noneYet: "Zatím nejsou žádné otevřené nabídky práce",
    tryFewer: "Zkuste méně filtrů nebo jiné klíčové slovo.",
    checkBack: "Podívejte se sem brzy znovu.",
    clearFilters: "Vymazat filtry",
    shown: (count: number) =>
      plural("cs", count, {
        one: `Zobrazena ${formatCount(count, "cs")} nabídka práce`,
        few: `Zobrazeny ${formatCount(count, "cs")} nabídky práce`,
        many: `Zobrazeno ${formatCount(count, "cs")} nabídky práce`,
        other: `Zobrazeno ${formatCount(count, "cs")} nabídek práce`,
      }),
    shownWithMore: (count: number) =>
      plural("cs", count, {
        one: `Zobrazena ${formatCount(count, "cs")} nabídka práce, další na následující stránce`,
        few: `Zobrazeny ${formatCount(count, "cs")} nabídky práce, další na následující stránce`,
        many: `Zobrazeno ${formatCount(count, "cs")} nabídky práce, další na následující stránce`,
        other: `Zobrazeno ${formatCount(count, "cs")} nabídek práce, další na následující stránce`,
      }),
    posted: (date: string) => `Zveřejněno <time>${date}</time>`,
    viewApplication: "Zobrazit žádost",
    viewApplicationOf: (title: string) => `Zobrazit žádost: ${title}`,
    showMore: "Zobrazit další nabídky práce",
    firstPage: "Zpět na první stránku",
  },
  heading: {
    place: (place: string) => `Nabídky práce: ${place}`,
    occupationInPlace: (occupation: string, place: string) => `Nabídky práce: ${occupation} – ${place}`,
  },
  browse: {
    openVacancies: (count: number) => `Otevřené nabídky práce od zaměstnavatelů na ${B}: ${formatCount(count, "cs")}.`,
    alsoSearchedAs: (words: string) => `Hledáno také jako: ${words}.`,
    relatedSearches: "Související hledání",
    moreFilters: "Hledat s dalšími filtry",
  },
  vacancy: {
    moreVacancies: "Další nabídky práce",
    report: "Nahlásit",
    reportVacancy: "Nahlásit tuto nabídku práce",
    reportCompany: "Nahlásit tuto společnost",
    notAvailable: "Nabídka práce není k dispozici",
    noLongerAvailable: "Tato nabídka práce už není k dispozici",
  },
} satisfies Translation<typeof en>;
