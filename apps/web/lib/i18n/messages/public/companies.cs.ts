import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./companies";

export default {
  find: {
    title: "Najít společnosti",
    lead: "Náborové společnosti a agentury práce s placeným partnerským tarifem najdou zaměstnavatele, kteří potřebují pracovníky: zaměstnavatele s veřejnou stránkou společnosti a otevřenými náborovými zakázkami, podle cílové země, odvětví, profese a počtu pracovníků.",
    findEmployers: "Najít zaměstnavatele",
    findEmployersFor: (name: string) => `Najít zaměstnavatele pro společnost <name>${name}</name>`,
    partnersOnly: "Hledání zaměstnavatelů je určeno náborovým společnostem a agenturám práce uvedeným v adresářích partnerů.",
    signInOrRegister: "Přihlaste se účtem své náborové společnosti nebo agentury práce a najděte zaměstnavatele, nebo svou společnost zaregistrujte.",
    signUpAsPartner: "Zaregistrovat se jako náborová společnost nebo agentura práce",
    whatTheSearchShows: "Co hledání zobrazuje",
    searchShows:
      "Zaměstnavatele, kteří zveřejňují stránku společnosti, s jejich veřejnými nabídkami práce, a otevřené náborové zakázky, které odpovídají zemím, jež společnost obsluhuje, a profesím, které uvádí. Filtry cílové země a odvětví má každý placený partnerský tarif; profesi, počet pracovníků a uložená hledání tarify Professional a Enterprise.",
    ordering: "Výsledky jsou seřazeny podle poslední aktivity každého zaměstnavatele, od nejnovější. Žádný zaměstnavatel neplatí za vyšší pozici.",
    notNamedHeading: "Zaměstnavatelé bez uvedeného jména",
    notNamed: (label: string) =>
      `Zaměstnavatel může zveřejnit náborovou zakázku bez svého jména. Zakázka se pak zobrazuje samostatně jako „${label}“, s odvětvím a cílovou zemí, a nikdy vedle stránky společnosti zaměstnavatele.`,
    contactOnlyByResponse: "Společnosti kontaktují zaměstnavatele pouze nabídkou na náborovou zakázku, nikdy e-mailem ani telefonem z hledání.",
  },
  page: {
    editPage: "Upravit stránku",
    reportCompany: "Nahlásit společnost",
    notAvailableTitle: "Stránka není dostupná",
    notAvailable: "Tato stránka společnosti není dostupná",
    basedInLabel: "Sídlo",
    basedIn: (country: string) => `Sídlo: ${country}`,
    industry: "Odvětví",
    website: "Web",
    aboutTheCompany: "O společnosti",
    openVacancies: "Volná místa",
    noOpenVacancies: "Momentálně žádná volná místa",
    checkBackSoon: "Podívejte se sem brzy znovu.",
    newestVacancies: (shown: number, total: number) => `Nejnovější volná místa: ${formatCount(shown, "cs")} z ${formatCount(total, "cs")}.`,
    place: (city: string, country: string) => `${city}, ${country}`,
    posted: (date: string) => `Zveřejněno <date>${date}</date>`,
    jobOrders: "Náborové zakázky",
    jobOrdersForPartner:
      "Požadavky na pracovní sílu, které tato společnost zveřejnila pro náborové společnosti a agentury práce. Otevřete zakázku a zjistěte, zda na ni vaše společnost může odpovědět.",
    jobOrdersForVisitor:
      "Požadavky na pracovní sílu, které tato společnost zveřejnila pro náborové společnosti a agentury práce; podrobnosti uvidí po přihlášení.",
    newestJobOrders: (shown: number, total: number) => `Nejnovější náborové zakázky: ${formatCount(shown, "cs")} z ${formatCount(total, "cs")}.`,
    jobOrderLine: (count: number, date: string) =>
      `<count>${formatCount(count, "cs")}</count> ${plural("cs", count, { one: "pracovník", few: "pracovníci", many: "pracovníka", other: "pracovníků" })} · Zveřejněno <date>${date}</date>`,
  },
} satisfies Translation<typeof en>;
