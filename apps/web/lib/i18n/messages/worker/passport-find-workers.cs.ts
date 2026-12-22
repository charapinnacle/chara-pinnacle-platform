import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-find-workers";

export default {
  willSee: "Firmy uvidí",
  neverSee: "Firmy nikdy neuvidí",
  preview: "Náhled vaší karty",
  visibilityFailed: "Vaše karta ve vyhledávání pracovníků nebyla změněna",
  sectionsFailed: "Sekce vaší karty nebyly změněny",
  fullProfileFailed: "Nastavení úplného profilu nebylo změněno",
  sections: {
    training: { label: "Školení", description: "Kurzy a kvalifikace s poskytovatelem a rokem." },
    employmentHistory: { label: "Pracovní historie", description: "Pozice, země a měsíce; nikdy název zaměstnavatele." },
    industries: { label: "Preferovaná odvětví", description: "Spolu s preferovanými typy úvazku." },
  },
  turnedOn: "Vaše karta je viditelná ve vyhledávání pracovníků",
  staysOn: "Vaše karta zůstává viditelná ve vyhledávání pracovníků",
  turnOffAnyTime: "Kdykoli ji můžete vypnout.",
  turnedOff: "Vaše karta je skrytá ve vyhledávání pracovníků",
  turnedOffDescription: "Firmy vás už nenajdou. Vaše konverzace zůstávají.",
  fullOn: "Firmy nyní mohou otevřít váš úplný profil",
  fullOnDescription: "Každá firma, která ho otevře, se zobrazí ve vašem protokolu přístupů.",
  fullOff: "Váš úplný profil je opět skrytý",
  fullOffDescription: "Firmy vidí vaši kartu bez vašeho jména.",
  sectionsSaved: "Sekce vaší karty byly uloženy",
  showCard: "Zobrazit mou kartu ve vyhledávání pracovníků",
  notVisible: "Neviditelná: firmy vás nemohou najít",
  hiddenByAccount: "Skrytá, dokud je váš účet pozastaven nebo se odstraňuje",
  visibleSince: (date: string) => `Viditelná od ${date}`,
  visibleSinceToday: "Viditelná od dnešního dne",
  unavailable: "Vyhledávání pracovníků teď nelze zapnout.",
  confirmBy: (date: string) =>
    `Do ${date} prosím potvrďte, že má vaše karta zůstat ve vyhledávání pracovníků. Bez odpovědi bude v ten den skryta.`,
  keepVisible: "Ponechat mou kartu viditelnou",
  alsoShow: "Na mé kartě zobrazit také",
  fullLabel: "Zpřístupnit můj úplný profil firmám",
  fullOnState:
    "Zapnuto: firmy s placeným tarifem mohou otevřít vaše jméno, město, praxi a dokumenty. Každé otevření je ve vašem protokolu přístupů.",
  fullOffState: "Vypnuto: firmy vidí vaši kartu bez vašeho jména a dokumentů.",
  fullDialogTitle: "Zpřístupnit váš úplný profil?",
  fullDialogWho:
    "Zaměstnavatelé, náborové společnosti a agentury práce s placeným tarifem budou moci z vaší karty otevřít váš úplný profil: jméno, město, titulek, povolání, praxi, dovednosti, jazyky, pracovní historii s názvy zaměstnavatelů, školení, povolení k práci a nahraný životopis a certifikáty.",
  fullDialogLog:
    "Každá firma, která ho otevře nebo stáhne dokument, se zobrazí ve vašem protokolu přístupů. Kdykoli to můžete vypnout a vypne se také, když kartu skryjete.",
  makeVisible: "Zpřístupnit",
  showDialogTitle: "Zobrazit vaši kartu ve vyhledávání pracovníků?",
  showDialogBody:
    "Zaměstnavatelé a náborové společnosti uvidí vaši kartu bez vašeho jména, fotografie, kontaktních údajů a dokumentů. Kdykoli ji můžete vypnout a jednou ročně se vás zeptáme, zda má zůstat.",
  consentWording: "Znění souhlasu",
  documentVersion: (title: string, version: number) => `${title}, verze ${version}`,
  draft: "Koncept",
  confirm: "Potvrdit",
} satisfies Translation<typeof en>;
