import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-search";

const B = BRAND_NAME;

export default {
  title: "Raskite kitą savo darbo galimybę",
  ignored: "Kai kurios paieškos parinktys buvo ignoruotos",
  activeFilters: "Aktyvūs filtrai",
  removeFilter: "Pašalinti filtrą",
  chips: {
    keyword: (value: string) => `Raktažodis: ${value}`,
    country: (name: string) => `Šalis: ${name}`,
    city: (name: string) => `Miestas: ${name}`,
    employer: (name: string) => `Darbdavys: ${name}`,
    experience: (years: number) =>
      `Mano patirtis: ${years} ${plural("lt", years, { one: "metai", few: "metai", many: "metų", other: "metų" })}`,
    occupation: (name: string) => `Profesija: ${name}`,
    industry: (name: string) => `Sektorius: ${name}`,
    employmentType: (type: string) => `Užimtumo tipas: ${type}`,
    recruitment: (value: string) => `Įdarbinimas: ${value}`,
    minimumSalary: (amount: string, currency: string, period: string) => `Minimalus atlyginimas: ${amount} ${currency} ${period}`,
    accommodation: "Suteikiamas apgyvendinimas",
    visaSupport: "Siūloma pagalba dėl vizos",
  },
  results: {
    noMatch: "Pagal jūsų paiešką darbo skelbimų nerasta",
    noneYet: "Aktyvių darbo skelbimų dar nėra",
    tryFewer: "Pabandykite naudoti mažiau filtrų arba kitą raktažodį.",
    checkBack: "Netrukus užsukite dar kartą.",
    clearFilters: "Išvalyti filtrus",
    shown: (count: number) =>
      plural("lt", count, {
        one: `Rodomas ${formatCount(count, "lt")} darbo skelbimas`,
        few: `Rodomi ${formatCount(count, "lt")} darbo skelbimai`,
        many: `Rodoma ${formatCount(count, "lt")} darbo skelbimo`,
        other: `Rodoma ${formatCount(count, "lt")} darbo skelbimų`,
      }),
    shownWithMore: (count: number) =>
      plural("lt", count, {
        one: `Rodomas ${formatCount(count, "lt")} darbo skelbimas, daugiau – kitame puslapyje`,
        few: `Rodomi ${formatCount(count, "lt")} darbo skelbimai, daugiau – kitame puslapyje`,
        many: `Rodoma ${formatCount(count, "lt")} darbo skelbimo, daugiau – kitame puslapyje`,
        other: `Rodoma ${formatCount(count, "lt")} darbo skelbimų, daugiau – kitame puslapyje`,
      }),
    posted: (date: string) => `Paskelbta <time>${date}</time>`,
    viewApplication: "Peržiūrėti paraišką",
    viewApplicationOf: (title: string) => `Peržiūrėti paraišką: ${title}`,
    showMore: "Rodyti daugiau darbo skelbimų",
    firstPage: "Grįžti į pirmąjį puslapį",
  },
  heading: {
    place: (place: string) => `Darbo skelbimai: ${place}`,
    occupationInPlace: (occupation: string, place: string) => `Darbo skelbimai: ${occupation} – ${place}`,
  },
  browse: {
    openVacancies: (count: number) => `Aktyvūs ${B} darbdavių darbo skelbimai: ${formatCount(count, "lt")}.`,
    alsoSearchedAs: (words: string) => `Taip pat ieškoma kaip: ${words}.`,
    relatedSearches: "Susijusios paieškos",
    moreFilters: "Ieškoti su daugiau filtrų",
  },
  vacancy: {
    moreVacancies: "Daugiau darbo skelbimų",
    report: "Pranešti",
    reportVacancy: "Pranešti apie šį darbo skelbimą",
    reportCompany: "Pranešti apie šią įmonę",
    notAvailable: "Darbo skelbimas nepasiekiamas",
    noLongerAvailable: "Šis darbo skelbimas nebegalioja",
  },
} satisfies Translation<typeof en>;
