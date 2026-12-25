import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers";

export default {
  title: "Najít pracovníky",
  intro:
    "Pracovníci, kteří se rozhodli, že je firmy mohou najít. Karty ukazují, co pracovník dělá, kde žije a kde chce pracovat a kdy je k dispozici, nikdy jeho jméno, fotografii ani kontaktní údaje.",
  howOrdered: "Jak jsou výsledky seřazeny",
  searchingForRequirement: (title: string) => `Hledání pro požadavek <link>${title}</link>. Uložené karty se ukládají k němu.`,
  someFiltersIgnored: "Některé filtry byly ignorovány",
  worker: "Pracovník",
  findPartnersFrom: (country: string) => `Najít náborové partnery pro pracovníky ze země: ${country}`,
  requestSentOn: (date: string) => `Žádost odeslána <time>${date}</time>`,
  viewFullProfile: "Zobrazit celý profil",
  ofWorker: (label: string) => `: ${label}`,
  refusals: {
    not_listed: "Vyhledávání pracovníků je pro společnosti uvedené v adresářích partnerů. Vaše společnost zatím uvedena není.",
    profile_hidden: "Náš tým skryl profil vaší společnosti, proto pro ni vyhledávání pracovníků není dostupné.",
    organization_suspended: "Vaše organizace je pozastavena, proto pro ni vyhledávání pracovníků není dostupné.",
    plan_required:
      "Vyhledávání pracovníků je součástí placených tarifů. Firmy s placeným tarifem vyhledávají pracovníky, kteří se rozhodli být k nalezení, podle povolání, země, jazyků, praxe a dostupnosti. Karty nikdy neukazují jméno, fotografii ani kontaktní údaje.",
  },
  upgradePlan: "Přejít na vyšší tarif",
  seeReview: "Zobrazit kontrolu vaší společnosti",
  seeDecision: "Zobrazit rozhodnutí",
  askOwner: "Požádejte vlastníka nebo správce vaší organizace, aby zvolil tarif.",
  tooManySearches: "Příliš mnoho vyhledávání. Počkejte minutu a zkuste to znovu.",
  advancedRequired:
    "Filtry dovedností, jazyků, praxe, odvětví, typu úvazku a oprávnění k práci jsou dostupné v tarifech Professional a Enterprise.",
  searchWithoutThem: "Hledat bez nich",
  results: "Výsledky",
  noMatchTitle: "Vašemu hledání neodpovídají žádní pracovníci",
  noMatchDescription: "Zkuste méně filtrů nebo jiné povolání.",
  noneVisibleTitle: "Zatím nejsou viditelní žádní pracovníci",
  noneVisibleDescription: "Pracovníci se zde zobrazí, jakmile se rozhodnou, že je firmy mohou najít.",
  clearFilters: "Vymazat filtry",
  workers: "Pracovníci",
  showMore: "Zobrazit další pracovníky",
  backToFirstPage: "Zpět na první stránku",
  noLongerVisible: "Tento pracovník už není viditelný.",
  noLongerVisibleLabel: "pracovník už není viditelný",
  savedForRequirement: "Uloženo pro tento požadavek",
  savedWorkers: "Uložení pracovníci",
  noSaved: "Zatím žádní uložení pracovníci. Stiskněte na kartě Uložit, aby zůstala zde.",
  matchedOn: (items: string) => `Shoda: ${items}`,
  withCountry: (label: string, country: string) => `${label}: ${country}`,
  matchLabels: {
    occupation: "povolání",
    headline: "titulek",
    skills: "dovednosti",
    current_country: "země pobytu",
    destination: "cílová země",
    availability: "dostupnost",
    experience: "praxe",
    industry: "odvětví",
    employment_type: "typ úvazku",
    work_authorization: "oprávnění k práci",
  },
  noWorkersFound: "Nenalezeni žádní pracovníci.",
  workersShown: (count: number) =>
    plural("cs", count, {
      one: `Zobrazen ${formatCount(count, "cs")} pracovník. Další jsou na následující stránce.`,
      few: `Zobrazeni ${formatCount(count, "cs")} pracovníci. Další jsou na následující stránce.`,
      many: `Zobrazeno ${formatCount(count, "cs")} pracovníka. Další jsou na následující stránce.`,
      other: `Zobrazeno ${formatCount(count, "cs")} pracovníků. Další jsou na následující stránce.`,
    }),
  workersFound: (count: number) =>
    plural("cs", count, {
      one: `Nalezen ${formatCount(count, "cs")} pracovník.`,
      few: `Nalezeni ${formatCount(count, "cs")} pracovníci.`,
      many: `Nalezeno ${formatCount(count, "cs")} pracovníka.`,
      other: `Nalezeno ${formatCount(count, "cs")} pracovníků.`,
    }),
  directContact: {
    partner_required: "Kontakt přes licencovaného partnera",
    blocked: "Přímý kontakt není povolen",
  },
  actions: {
    releaseOff: "Vyhledávání pracovníků momentálně není dostupné.",
    notVisible: "Tento pracovník už ve vyhledávání pracovníků není viditelný.",
    requirementClosed: "Pro tento požadavek už nelze ukládat karty, protože je uzavřen.",
    notInPlan: "Vyhledávání pracovníků je součástí placených tarifů.",
  },
} satisfies Translation<typeof en>;
