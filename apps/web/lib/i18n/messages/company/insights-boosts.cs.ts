import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boosts";

export default {
  title: "Zvýraznění profilu",
  currentBoost: "Aktuální zvýraznění",
  boostedUntil: (date: string) => `Váš profil je zvýrazněn do <time>${date}</time>.`,
  paidUntil: (date: string) => `Vaše zvýraznění je zaplaceno a platí do <time>${date}</time>.`,
  notBoosted: "Váš profil není zvýrazněn.",
  howItShows:
    "Zvýrazněný profil se zobrazuje s označením „Zvýrazněno“ v samostatné oblasti nad výsledky vašeho katalogu, kdykoli odpovídá všem filtrům vyhledávání, nejvýše tři společnosti najednou. Platba nikdy nemění pořadí výsledků. <link>Jak se řadí výsledky</link>",
  boosts: "Nabídka zvýraznění",
  paymentsLater: "Zvýraznění bude možné koupit, jakmile budou nastaveny platby.",
  membersCannotBuy: "Zvýraznění může koupit pouze vlastník a správci vaší společnosti.",
  startsAfterCurrent: "Zvýraznění koupené nyní začne, až skončí to současné.",
  days: (days: number) => plural("cs", days, { one: `${days} den`, few: `${days} dny`, many: `${days} dne`, other: `${days} dní` }),
  priceLine: (price: string, days: number) =>
    `${price} za ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}, bez DPH`,
  vatNote: "DPH se připočte při platbě. Zvýraznění je jednorázová platba: neobnovuje se a nemění váš tarif.",
  boostedLabel: "Zvýrazněno",
  boostedCompanies: "Zvýrazněné společnosti",
  railNote:
    "Placené umístění. Zde se odděleně od výsledků zobrazují zvýrazněné společnosti, které odpovídají vašemu vyhledávání; platba nikdy nemění pořadí výsledků.",
  rankingBoostCopy:
    "Náborová společnost nebo agentura práce může zaplatit za zvýraznění svého profilu. Až tři zvýrazněné společnosti, které odpovídají všem filtrům vašeho vyhledávání, se zobrazují v samostatné oblasti nad výsledky, každá s označením „Zvýrazněno“; když jich odpovídá více, střídají se každou hodinu. Zvýraznění nikdy nemění pořadí výsledků ani to, zda se v nich společnost zobrazí.",
  basedIn: (country: string) => `Sídlo: ${country}`,
  marketsServed: (countries: string) => `Obsluhované trhy: ${countries}`,
  recruitsFor: (countries: string) => `Nabírá pro: ${countries}`,
  staffingTypes: (types: string) => `Typy zprostředkování: ${types}`,
  occupations: (names: string) => `Povolání: ${names}`,
  failure: "Platbu se nepodařilo zahájit. Nic nebylo účtováno. Zkuste to znovu.",
  refusals: {
    notListed: "Vaše společnost může koupit zvýraznění, jakmile bude její profil zveřejněn v katalogu.",
    boostsOff: "Zvýraznění teď nelze koupit.",
    notSoldOnline: "Toto zvýraznění nelze koupit online. Znovu načtěte stránku a uvidíte nabízená zvýraznění.",
    otherType: "Toto zvýraznění je pro jiný typ společnosti.",
    suspended: "Tato organizace je pozastavena, proto nemůže koupit zvýraznění.",
  },
} satisfies Translation<typeof en>;
