import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./corridors";

export default {
  workersAvailable: "Dostupní pracovníci",
  recruitmentPartners: "Náboroví partneři",
  staffingPartners: "Partneři – agentury práce",
  signInToSee: "Přihlaste se a uvidíte dostupné pracovníky",
  fewerThan: (min: number) => `Méně než ${min}`,
  notShownYet: "Zatím se nezobrazuje",
  figuresAsOf: (date: string) => `Údaje k ${date}.`,
  seeNetwork: (country: string) => `Zobrazit síť pracovní síly: ${country}`,
  to: "–",
  pair: (source: string, destination: string) => `${source} – ${destination}`,
  index: {
    title: "Koridory pracovní síly",
    lead: "Odkud uvedení náboroví partneři a agentury práce získávají pracovníky a pro které země nabírají. Každé číslo pochází z profilů a nabídek samotných partnerů.",
    threshold: (min: number) =>
      `Koridor se uvede, jakmile počet partnerů, kteří v něm působí, dosáhne ${min}. Počty nižší než ${min} se zobrazují jako „Méně než ${min}“ a dostupní pracovníci jsou rozpětí, které se přihlášeným uživatelům zobrazí, jakmile počet partnerů nabízejících pracovníky v koridoru dosáhne ${min}.`,
    filter: "Filtrovat koridory",
    destinationCountry: "Cílová země",
    allDestinations: "Všechny cílové země",
    sourceCountry: "Zdrojová země",
    allSources: "Všechny zdrojové země",
    applyFilters: "Použít filtry",
    noMatchTitle: "Těmto zemím neodpovídá žádný koridor",
    noneTitle: "Zatím nejsou žádné koridory k zobrazení",
    noMatchText: "Zkuste jinou zemi, nebo zobrazte všechny koridory.",
    noneText: (min: number) => `Koridor se zobrazí, jakmile počet uvedených partnerů, kteří v něm působí, dosáhne ${min}.`,
    showEvery: "Zobrazit všechny koridory",
    corridors: "Koridory",
  },
  corridor: {
    description: (source: string, destination: string) =>
      `Náboroví partneři a agentury práce, které získávají pracovníky ze zdrojové země pro zaměstnavatele v cílové zemi. Zdrojová země: ${source}. Cílová země: ${destination}.`,
    figures: "Údaje koridoru",
    industries: "Odvětví",
    suppressed: (min: number) => `V tomto koridoru působí méně než ${min} uvedených partnerů, proto se jeho údaje zatím nezobrazují.`,
    seeRecruitment: "Zobrazit náborové partnery",
    seeStaffing: "Zobrazit agentury práce",
    footnote: (min: number) =>
      `Počty nižší než ${min} se zobrazují jako „Méně než ${min}“. Dostupní pracovníci jsou rozpětí podle nabídek, které partneři nedávno potvrdili; přihlášeným uživatelům se zobrazí, jakmile počet partnerů nabízejících zde pracovníky dosáhne ${min}.`,
  },
  network: {
    breadcrumb: (country: string) => `Síť: ${country}`,
    title: (country: string) => `Síť pracovní síly: ${country}`,
    description: (country: string) =>
      `Náboroví partneři a agentury práce, které obsluhují zaměstnavatele v této zemi, podle odvětví a profese. Země: ${country}.`,
    emptyTitle: (country: string) => `Zatím žádná síť k zobrazení: ${country}`,
    emptyText: (min: number) => `Odvětví se zobrazí, jakmile počet uvedených partnerů, kteří ho zde obsluhují, dosáhne ${min}.`,
    seeAll: "Zobrazit všechny koridory",
    occupationsIn: (industry: string) => `Profese v odvětví: ${industry}`,
    recruitmentBySource: "Náborové společnosti podle země, ze které získávají pracovníky",
    staffingByBase: "Agentury práce podle země svého sídla",
    countryCompanies: (country: string, count: number) =>
      `${country}: ${formatCount(count, "cs")} ${plural("cs", count, { one: "společnost", few: "společnosti", many: "společnosti", other: "společností" })}`,
    noCountry: (min: number) => `Zatím žádná země, kde počet společností dosahuje ${min}`,
    footnote: (min: number) =>
      `Počty nižší než ${min} se zobrazují jako „Méně než ${min}“ a odvětví, profese a země s počtem partnerů nižším než ${min} nejsou uvedeny. Dostupní pracovníci se zobrazují přihlášeným uživatelům. Interaktivní mapa sítě bude k dispozici později.`,
  },
} satisfies Translation<typeof en>;
