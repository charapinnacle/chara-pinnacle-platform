import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./direct-hiring-rules";

export default {
  title: "Pravidla přímého náboru",
  intro:
    "Pro každou zdrojovou zemi a volitelně i cílovou zemi určují, zda zaměstnavatelé smějí najímat pracovníky přímo, potřebují licencovaného partnera, nebo přímo najímat nesmějí. Zdrojová země je země, kde pracovník právě žije. Země bez pravidla povoluje přímý nábor s obecným upozorněním z nastavení platformy. Pravidla nastavujte až po právní kontrole; partnerské kanály zůstávají dostupné bez ohledu na pravidlo.",
  rules: {
    allowed: "Přímý nábor povolen",
    licensed_partner_required: "Vyžadován licencovaný partner",
    blocked: "Přímý nábor zakázán",
  },
  allDestinations: "Všechny cílové země",
  list: {
    title: "Pravidla",
    description:
      "Jedno pravidlo pro každou zdrojovou a cílovou zemi. Pravidlo pro jednu cílovou zemi má přednost před pravidlem pro všechny cílové země téže zdrojové země.",
    empty: "Zatím žádná pravidla, přímý nábor je povolen s obecným upozorněním",
    columns: ["Země", "Pravidlo", "Upozornění", "Právní stanovisko", "Poslední změna", "Akce"],
    toDestination: (destination: string) => `Cíl: ${destination}`,
    changedToday: "Naposledy změněno dnes",
    changedDaysAgo: (days: number) =>
      `Naposledy změněno před ${formatCount(days, "cs")} ${plural("cs", days, { one: "dnem", few: "dny", many: "dne", other: "dny" })}`,
    by: (name: string) => `, autor: ${name}`,
    reviewDue: "Vyžaduje kontrolu",
  },
  dialog: {
    failure: "Pravidlo nebylo uloženo",
    edit: (pair: string) => `Upravit<sr> pravidlo: ${pair}</sr>`,
    editTitle: (pair: string) => `Upravit pravidlo: ${pair}`,
    add: "Přidat pravidlo",
    addTitle: "Nové pravidlo",
    intro:
      "Pravidlo nastavte až po právní kontrole. Upozornění se zobrazuje zaměstnavatelům a pracovníkům; odkaz na právní stanovisko vidí jen správci. Nejde o právní poradenství pro nikoho.",
    sourceCountry: "Zdrojová země",
    destination: "Cíl",
    destinationCountry: "Cílová země",
    sourceHint: "Země, kde pracovník právě žije, nikdy ne státní příslušnost.",
    chooseCountry: "Vyberte zemi",
    noCountry: "Žádná odpovídající země",
    destinationHint: "Ponechte „Všechny cílové země“ u pravidla, které platí pro každou zemi práce.",
    rule: "Pravidlo",
    chooseRule: "Vyberte pravidlo",
    notice: "Upozornění",
    noticeHint: (min: number, max: number) => `Zobrazuje se tam, kde pravidlo platí. ${min} až ${formatCount(max, "cs")} znaků, jeden odstavec.`,
    reference: "Odkaz na právní stanovisko",
    referenceHint: (max: number) => `Povinné. Stanovisko, o které se pravidlo opírá, 1 až ${max} znaků.`,
    save: "Uložit pravidlo",
    saved: "Pravidlo je uloženo",
  },
  remove: {
    button: (pair: string) => `Smazat<sr> pravidlo: ${pair}</sr>`,
    title: (pair: string) => `Smazat pravidlo: ${pair}`,
    failure: "Pravidlo nebylo smazáno",
    done: "Pravidlo je smazáno",
    submit: "Smazat pravidlo",
    consequencePair: (source: string, destination: string) =>
      `Zdrojová země: ${source}. Cílová země: ${destination}. Po smazání tohoto pravidla platí pravidlo zdrojové země pro všechny cílové země, a pokud žádné není, výchozí nastavení: přímý nábor je povolen s obecným upozorněním.`,
    consequenceSource: (source: string) =>
      `Zdrojová země: ${source}. Znovu platí výchozí nastavení: přímý nábor je povolen s obecným upozorněním, kromě cílových zemí, pro které zůstává samostatné pravidlo.`,
  },
  history: {
    title: "Změny",
    description: "Posledních 50 změn, od nejnovějších, se správcem a důvodem.",
    empty: "Nejsou zaznamenány žádné změny",
    caption: "Změny pravidel přímého náboru, od nejnovějších",
    columns: ["Čas", "Správce", "Změna", "Důvod"],
    formerAdministrator: "Bývalý správce",
    noneRecorded: "Nezaznamenáno",
    pair: (source: string, destination: string) => `${source} → ${destination}`,
    allDestinations: "všechny cílové země",
    added: (pair: string, rule: string) => `Přidáno ${pair}: ${rule}`,
    deleted: (pair: string, rule: string) => `Smazáno ${pair}: ${rule}`,
    changed: (pair: string, changes: string) => `Změněno ${pair}: ${changes}`,
    ruleChange: (from: string, to: string) => `pravidlo ${from} → ${to}`,
    noticeChange: "upozornění",
    opinionChange: (from: string, to: string) => `právní stanovisko ${from} → ${to}`,
    separator: "; ",
    changedARule: "Změněno pravidlo",
  },
} satisfies Translation<typeof en>;
