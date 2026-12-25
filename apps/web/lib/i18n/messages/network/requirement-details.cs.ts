import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-details";

export default {
  view: {
    numberOfWorkers: "Počet pracovníků",
    location: "Místo",
    furtherDestinations: "Další cílové země",
    industry: "Odvětví",
    startDate: "Datum nástupu",
    projectDuration: "Doba trvání projektu",
    permanent: "Trvalý nebo na dobu neurčitou",
    employmentType: "Typ úvazku",
    experience: "Praxe",
    notStated: "Neuvedeno",
    salary: "Mzda nebo rozpočet",
    accommodation: "Ubytování",
    workPermit: "Podpora při získání pracovního povolení",
    visa: "Podpora při získání víza",
    recruitment: "Nábor",
    partners: "Partneři pro pracovní sílu",
    whoCanSeeIt: "Kdo ho uvidí",
    marketplaceWithName: "Burza náborových zakázek, s názvem vaší společnosti",
    marketplaceWithoutName: "Burza náborových zakázek, bez názvu vaší společnosti",
    publishedOn: "Zveřejněno",
    occupations: "Profese",
    skills: "Dovednosti",
    yes: "Ano",
    no: "Ne",
  },
  history: {
    loadFailed: "Změny se nepodařilo načíst. Načtěte stránku znovu a zkuste to znovu.",
    changedOn: (date: string) => `Změněno <time>${date}</time>`,
    changedOnBy: (date: string, who: string) => `Změněno <time>${date}</time> · ${who}`,
    before: "Před: ",
    after: "Po: ",
    none: "Žádné",
    formerMember: "Bývalý člen",
    companyMember: "Člen vaší společnosti",
  },
  notice: {
    closesOn: (date: string) => `Uzávěrka: <time>${date}</time>`,
    extendHint: "Pokud pracovníky stále potřebujete, prodlužte ho; partneři mohou do té doby podávat nabídky.",
    pausedNote:
      "Požadavek, který jste pozastavili, se k tomuto datu také uzavře, pokud ho neprodloužíte. Požadavek pozastavený kvůli skončení předplatného zůstane pozastavený, dokud ho znovu neotevřete.",
  },
  partners: {
    heading: "Partneři pro tento požadavek",
    draft: (countries: string) =>
      `Prohlédněte si náhled partnerů v katalogu, kteří obsluhují tyto profese. Cílové země: ${countries}. Zveřejněte požadavek, abyste s nimi mohli spolupracovat.`,
    published: (countries: string) =>
      `Prohlédněte si partnery v katalogu, kteří obsluhují tyto profese, i důvody, proč je každý z nich navržen. Cílové země: ${countries}.`,
    button: "Najít partnery pro tento požadavek",
  },
  workers: {
    heading: "Pracovníci pro tento požadavek",
    body: "Prohledejte pracovníky, kteří chtějí být nalezeni, počínaje profesí a místem určení tohoto požadavku, a uložte si vhodné karty.",
    button: "Najít pracovníky pro tento požadavek",
  },
  match: {
    body: "Podívejte se na pracovníky, náborové partnery a partnery pro agenturní zaměstnávání, jejichž profily odpovídají tomuto požadavku, a proč každý z nich odpovídá.",
    button: "Najít shody",
  },
  vacancies: {
    heading: "Nabídky práce pro přímé žádosti",
    loadFailed: "Propojené nabídky práce se nepodařilo načíst. Načtěte stránku znovu a zkuste to znovu.",
    introCreate:
      "Uchazeči se na požadavek na pracovní sílu nehlásí. Vytvořte jeden koncept nabídky práce pro každou profesi, zkontrolujte ho a zveřejněte, abyste dostávali žádosti.",
    introCreated: "Uchazeči se na požadavek na pracovní sílu nehlásí. Tyto nabídky práce byly vytvořeny z něj.",
    anonymous:
      "Partneři vidí tento požadavek jako náborovou zakázku bez názvu vaší společnosti. Zveřejněná nabídka práce název vaší společnosti zobrazuje, proto každou nabídku před zveřejněním upravte a vynechte vše, podle čeho by ji partneři mohli spojit s náborovou zakázkou. Nabídky práce se vytvářejí bez města a mzdy: zadáním stejného města a mzdy jako v náborové zakázce umožníte partnerům nabídku s ní spojit.",
    list: "Propojené nabídky práce",
    created: (date: string) => `Vytvořeno ${date}`,
    none: "Z tohoto požadavku zatím nebyly vytvořeny žádné nabídky práce.",
  },
} satisfies Translation<typeof en>;
