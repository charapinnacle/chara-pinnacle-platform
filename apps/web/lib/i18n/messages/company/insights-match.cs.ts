import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match";

export default {
  intro:
    "Řekněte nám, co potřebujete, a uvidíte pracovníky a partnerské společnosti na platformě, které tomu odpovídají, i proč. Párování používá strukturovaná data profilů a nabídek podle zdokumentovaných pravidel, stejných pro každou společnost.",
  runGone: "Tato shoda už není k dispozici. Shody se uchovávají 90 dní; spusťte vyhledávání znovu níže.",
  unavailableForOrg: "CHARA Match není pro tuto organizaci k dispozici.",
  kindLabels: { worker: "Pracovníci", recruitment_partner: "Náboroví partneři", staffing_partner: "Partneři – agentury práce" },
  noMatches: {
    worker: "Žádní odpovídající pracovníci",
    recruitment_partner: "Žádní odpovídající náboroví partneři",
    staffing_partner: "Žádní odpovídající partneři – agentury práce",
  },
  disclaimer: "Shody vycházejí z profilových údajů, které zadali pracovníci a společnosti. Nezaručují dostupnost ani úspěšné přijetí.",
  whyThisMatch: "Proč tato shoda",
  score: (score: number) => `Skóre shody: ${formatCount(score, "cs")} ze 100`,
  matches: "Shody",
  workersLater: "Profily pracovníků za tímto počtem bude možné zobrazit, jakmile bude na platformě dostupné vyhledávání pracovníků.",
  unavailable: "Tyto shody nejsou pro tuto organizaci k dispozici.",
  tryAnother: "Zkuste jiné povolání, cílovou zemi nebo typ náboru.",
  showMore: "Zobrazit další shody",
  backToFirst: "Zpět na první stránku",
  networkTitle: "Potenciální síť pracovní síly",
  noWorkforce: "Tito partneři zatím k datu nástupu neuvedli žádnou pracovní sílu",
  workforceListed: (range: string) => `Pracovníci, které tito partneři uvedli jako dostupné: ${range}`,
  sourceCountries: (names: string) => `Dostupné zdrojové země: ${names}`,
  noSourceCountries: "Zatím nejsou uvedeny žádné zdrojové země",
  viewMatches: "Zobrazit shody",
  fewerMatchingWorkers: (threshold: number) => `Odpovídající pracovníci: méně než ${formatCount(threshold, "cs")}`,
  matchingWorkers: (count: number) => `Odpovídající pracovníci: ${formatCount(count, "cs")}`,
  recruitmentPartners: (count: number) => `Náboroví partneři: ${formatCount(count, "cs")}`,
  staffingPartners: (count: number) => `Partneři – agentury práce: ${formatCount(count, "cs")}`,
  points: (points: number) => `${formatCount(points, "cs")} ${plural("cs", points, { one: "bod", few: "body", many: "bodu", other: "bodů" })}`,
  reasons: {
    worksAs: (occupation: string) => `Povolání: ${occupation}`,
    supplies: (occupation: string) => `Dodává pracovníky: ${occupation}`,
    mayWorkIn: (countries: string) => `Povolení k práci: ${countries}`,
    wantsToWorkIn: (countries: string) => `Preferované země práce: ${countries}`,
    serves: (countries: string) => `Obsluhované země: ${countries}`,
    sourcesFrom: (countries: string) => `Země původu pracovníků: ${countries}`,
    worksIn: (industry: string) => `Odvětví: ${industry}`,
    workforceByStart: (range: string) => `Pracovníci uvedení jako dostupní k datu nástupu: ${range}`,
    availableNow: "K dispozici ihned",
    availableFrom: (date: string) => `K dispozici od ${date}`,
  },
} satisfies Translation<typeof en>;
