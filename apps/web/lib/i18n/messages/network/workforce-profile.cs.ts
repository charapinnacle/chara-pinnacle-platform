import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-profile";

export default {
  title: "Profil pracovní síly",
  description:
    "Zaměstnavatelé a náborové zakázky vás najdou podle zemí, kde působíte, a podle toho, co nabízíte. Jakmile bude vaše společnost zveřejněna, uvidí je každý ve vašem profilu.",
  previewLink: "Náhled veřejného profilu",
  boostLink: "Zvýraznit profil",
  sections: {
    whereYouServe: "Kde působíte",
    whatYouOffer: "Co nabízíte",
    licences: "Licence",
    recruitingCapacity: "Náborová kapacita",
    availableWorkforce: "Dostupná pracovní síla",
    standardTerms: "Standardní podmínky",
    trackRecord: "Dosavadní výsledky",
  },
  whereYouServeDescription: "Odkud pocházejí vaši pracovníci a kam je umisťujete.",
  offerRecruitDescription: "Povolání, pro která provádíte nábor, a způsob vaší práce.",
  offerSupplyDescription: "Povolání, pro která poskytujete pracovníky, a způsob vaší práce.",
  licencesRecruitDescription: `Licence nebo registrace, kterou máte pro každou zemi, kde provádíte nábor. Dokud nebude k dispozici ověření, vidí ji jen tým ${BRAND_NAME}.`,
  licencesSupplyDescription: `Licence nebo registrace, kterou máte pro každou zemi, kde poskytujete pracovníky. Dokud nebude k dispozici ověření, vidí ji jen tým ${BRAND_NAME}.`,
  availabilityRecruitDescription: (days: number) =>
    `Uchazeči, které můžete navrhnout a získat, podle povolání a zdrojové země. Přihlášení uživatelé vidí každý záznam potvrzený za posledních ${formatCount(days, "cs")} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}.`,
  availabilitySupplyDescription: (days: number) =>
    `Vaši zaměstnanci, které můžete poskytnout, podle povolání a zdrojové země. Přihlášení uživatelé vidí každý záznam potvrzený za posledních ${formatCount(days, "cs")} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}.`,
  termsDescription: "Poplatek, který obvykle účtujete, zobrazený ve vašem veřejném profilu. Každá nabídka na náborovou zakázku uvádí vlastní poplatek.",
  recordDescription: "Co vaše společnost dosud dokázala, zobrazené ve vašem veřejném profilu tak, jak to uvádíte.",
  terms: {
    occupations: "Povolání",
    industries: "Odvětví",
    languages: "Jazyky",
    recruitmentType: "Typ náboru",
    supplyType: "Typ poskytování",
    staffingTypes: "Formy poskytování pracovníků",
    companySize: "Velikost společnosti",
    yearFounded: "Rok založení",
  },
  notGiven: "Zatím neuvedeno.",
  noTerms: "Standardní podmínky nejsou uvedeny",
  noRecord: "Dosavadní výsledky nejsou uvedeny",
  hires: (count: number) => `Přijetí přes ${BRAND_NAME}: ${formatCount(count, "cs")}`,
  hiresNote: `(počítá ${BRAND_NAME} z nabídek, které zaměstnavatelé vybrali)`,
  previewTitle: "Náhled profilu",
  previewPublic: "Náhled – toto je váš veřejný profil. <link>Otevřít veřejnou stránku</link>",
  previewNotPublic: "Náhled – profil není veřejný. Zaměstnavatelé a návštěvníci jej uvidí, jakmile bude vaše společnost zveřejněna.",
  backToProfile: "Zpět na profil pracovní síly",
} satisfies Translation<typeof en>;
