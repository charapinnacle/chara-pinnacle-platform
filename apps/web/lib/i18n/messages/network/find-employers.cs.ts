import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers";

export default {
  title: "Najít zaměstnavatele",
  intro:
    "Zaměstnavatelé s veřejnou firemní stránkou a otevřené náborové zakázky, které můžete obsadit, od nejnovější aktivity. Pokud se zaměstnavatel rozhodl nebýt jmenován, jeho náborová zakázka se zobrazuje samostatně jako „Společnost neuvedena“.",
  howOrdered: "Jak jsou výsledky seřazeny",
  someFiltersIgnored: "Některé filtry byly ignorovány",
  jobOrdersOf: (name: string) => `Náborové zakázky: ${name}`,
  whyOnlyTitle: (title: string) => `Proč se zobrazuje jen název: ${title}`,
  openJobOrder: "Otevřít náborovou zakázku",
  refusals: {
    not_listed: "Vyhledávání zaměstnavatelů je pro společnosti uvedené v adresářích partnerů. Vaše společnost zatím uvedena není.",
    profile_hidden: "Náš tým skryl profil vaší společnosti, proto pro ni vyhledávání zaměstnavatelů není dostupné.",
    organization_suspended: "Vaše společnost je pozastavena, proto pro ni vyhledávání zaměstnavatelů není dostupné.",
    plan_required:
      "Vyhledávání zaměstnavatelů je součástí placených partnerských tarifů. Zvolte tarif a vyhledávejte zaměstnavatele a jejich náborové zakázky.",
  },
  choosePlan: "Zvolit tarif",
  seeReview: "Zobrazit kontrolu vaší společnosti",
  seeDecision: "Zobrazit rozhodnutí",
  askOwner: "Požádejte vlastníka nebo správce vaší společnosti, aby zvolil tarif.",
  tooManySearches: "Příliš mnoho vyhledávání. Počkejte minutu a zkuste to znovu.",
  advancedRequired: "Filtry povolání a velikosti jsou dostupné v tarifu Professional.",
  searchWithoutThem: "Hledat bez nich",
  noMatchTitle: "Vašim filtrům neodpovídají žádní zaměstnavatelé ani náborové zakázky",
  noneTitle: "Vašemu profilu zatím neodpovídají žádní zaměstnavatelé ani náborové zakázky",
  noMatchDescription: "Zkuste méně filtrů nebo jinou cílovou zemi.",
  noneDescription: "Zaměstnavatelé se zde zobrazí, když zveřejní firemní stránku nebo náborovou zakázku pro země, kde působíte.",
  clearFilters: "Vymazat filtry",
  editWhereYouServe: "Upravit Kde působíte",
  results: "Zaměstnavatelé a náborové zakázky",
  showMore: "Zobrazit další výsledky",
  backToFirstPage: "Zpět na první stránku",
  savedSearches: "Uložená hledání",
  noSavedSearches: "Zatím žádná uložená hledání. Zvolte filtry a stiskněte Uložit hledání.",
  resultsShown: (count: number) =>
    plural("cs", count, {
      one: `Zobrazen ${formatCount(count, "cs")} výsledek`,
      few: `Zobrazeny ${formatCount(count, "cs")} výsledky`,
      many: `Zobrazeno ${formatCount(count, "cs")} výsledku`,
      other: `Zobrazeno ${formatCount(count, "cs")} výsledků`,
    }),
  resultsShownMore: (count: number) =>
    plural("cs", count, {
      one: `Zobrazen ${formatCount(count, "cs")} výsledek, další na následující stránce`,
      few: `Zobrazeny ${formatCount(count, "cs")} výsledky, další na následující stránce`,
      many: `Zobrazeno ${formatCount(count, "cs")} výsledku, další na následující stránce`,
      other: `Zobrazeno ${formatCount(count, "cs")} výsledků, další na následující stránce`,
    }),
  vacancies: (count: number) =>
    plural("cs", count, {
      one: `${formatCount(count, "cs")} veřejná nabídka práce`,
      few: `${formatCount(count, "cs")} veřejné nabídky práce`,
      many: `${formatCount(count, "cs")} veřejné nabídky práce`,
      other: `${formatCount(count, "cs")} veřejných nabídek práce`,
    }),
  jobOrders: (count: number) => `Otevřené náborové zakázky pro vás: ${formatCount(count, "cs")}`,
  jobOrdersNewest: (count: number, shown: number) =>
    `Otevřené náborové zakázky pro vás: ${formatCount(count, "cs")}, zobrazeny nejnovější: ${formatCount(shown, "cs")}`,
  atLeastWorkers: (count: number) =>
    plural("cs", count, {
      one: `alespoň ${formatCount(count, "cs")} pracovník`,
      few: `alespoň ${formatCount(count, "cs")} pracovníci`,
      many: `alespoň ${formatCount(count, "cs")} pracovníka`,
      other: `alespoň ${formatCount(count, "cs")} pracovníků`,
    }),
  actions: {
    releaseOff: "Vyhledávání zaměstnavatelů momentálně není dostupné.",
    chooseFilter: "Chcete-li uložit hledání, zvolte alespoň jeden filtr.",
    notInPlan: "Uložená hledání jsou dostupná v tarifech Professional a Enterprise.",
    invalid: "Chcete-li uložit hledání, zvolte filtry ze seznamů.",
    alreadyDeleted: "Toto uložené hledání už bylo smazáno.",
  },
} satisfies Translation<typeof en>;
