import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability";

export default {
  saveFailed: "Záznam se nepodařilo uložit",
  addListing: "Přidat záznam",
  listingsOfLimit: (count: number, limit: number) =>
    `${formatCount(count, "cs")} z ${formatCount(limit, "cs")} ${plural("cs", limit, { one: "záznamu", few: "záznamů", many: "záznamu", other: "záznamů" })}.`,
  emptyTitle: "Zatím není uvedena žádná dostupnost",
  emptyMember: "Pracovníky, které vaše společnost může poskytnout, uvádí vlastník nebo správce.",
  emptyNoProfile:
    "Záznam uvádí jedno z povolání, která nabízíte, a jednu ze zemí, ze kterých získáváte pracovníky. Nejprve je přidejte výše.",
  listLabel: "Záznamy o dostupnosti",
  heading: (occupation: string, country: string) => `${occupation}, ${country}`,
  listingName: (occupation: string, country: string) => `${occupation}, ${country}`,
  edit: "Upravit",
  delete: "Smazat",
  theListingFor: (name: string) => ` záznam: ${name}`,
  editTitle: "Upravit záznam",
  deleteTitle: (name: string) => `Smazat záznam (${name})?`,
  listingSaved: "Záznam uložen",
  occupation: "Povolání",
  chooseOccupation: "Vyberte povolání",
  noMatchingOccupation: "Žádné odpovídající povolání",
  sourceCountry: "Zdrojová země",
  chooseCountry: "Vyberte zemi",
  noMatchingCountry: "Žádná odpovídající země",
  forExample: (value: string) => `Například ${value}`,
  availableFrom: "K dispozici od",
  availableFromHint: "Dřívější datum se uloží jako dnešní.",
  skillsLegend: "Dovednosti pracovníků",
  optional: "(nepovinné)",
  language: "Jazyk",
  chooseLanguage: "Vyberte jazyk",
  noMatchingLanguage: "Žádný odpovídající jazyk",
  levelAtLeast: "Úroveň alespoň",
  chooseLevel: "Vyberte úroveň",
  experienceAtLeast: "Praxe alespoň (roky)",
  certificates: "Certifikáty a testy",
  certificatesHint: (max: number) =>
    `Například „svářeči podle ISO 9606-1, 3G a 6G, s odbornou zkouškou“. Nejvýše ${formatCount(max, "cs")} znaků.`,
  cancel: "Zrušit",
  saving: "Ukládání...",
  saveListing: "Uložit záznam",
  deleteFailed: "Záznam se nepodařilo smazat",
  deleteBody: "Záznam bude odstraněn. Tuto akci nelze vrátit zpět.",
  listingDeleted: "Záznam smazán",
  deleteListing: "Smazat záznam",
  partnerTypes: {
    recruitment_company: {
      available: "Kandidáti připravení k představení",
      monthly: "Kandidáti získaní za měsíc",
      intro: "Kolik prověřených kandidátů můžete představit nyní a získat každý měsíc, pro jedno povolání a zdrojovou zemi.",
      line: (available: number, monthly: number, date: string) =>
        `Připravení kandidáti: ${formatCount(available, "cs")}, měsíčně: ${formatCount(monthly, "cs")}, od ${date}`,
      empty: "Uveďte, kolik kandidátů můžete představit nyní a získat každý měsíc, podle povolání a zdrojové země.",
    },
    staffing_company: {
      available: "Pracovníci k dispozici nyní",
      monthly: "Další pracovníci za měsíc",
      intro: "Kolik pracovníků, které zaměstnáváte, můžete poskytnout nyní a každý měsíc, pro jedno povolání a zdrojovou zemi.",
      line: (available: number, monthly: number, date: string) =>
        `K dispozici: ${formatCount(available, "cs")}, měsíčně: ${formatCount(monthly, "cs")}, od ${date}`,
      empty: "Uveďte, kolik pracovníků můžete poskytnout nyní a každý měsíc, podle povolání a zdrojové země.",
    },
  },
  errors: {
    chooseOccupation: "Vyberte povolání.",
    occupationNotOffered: "Vyberte jedno z povolání, která nabízíte.",
    chooseSourceCountry: "Vyberte zdrojovou zemi.",
    countryNotSourced: "Vyberte jednu ze zemí, ze kterých získáváte pracovníky.",
    enterAvailable: "Zadejte, kolik pracovníků je k dispozici nyní.",
    enterMonthly: "Zadejte, kolik pracovníků můžete poskytnout každý měsíc.",
    enterAvailableFrom: "Zadejte datum, od kterého jsou pracovníci k dispozici.",
    wholeNumber: (min: number, max: number) => `Zadejte celé číslo od ${formatCount(min, "cs")} do ${formatCount(max, "cs")}.`,
    validDate: "Vyberte platné datum.",
    dateWithinDays: (days: number) =>
      `Vyberte datum nejvýše ${formatCount(days, "cs")} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })} dopředu.`,
  },
} satisfies Translation<typeof en>;
