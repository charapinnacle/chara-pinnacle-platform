import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests";

export default {
  title: "Žádosti o kontakt",
  received: (date: string) => `Doručeno <time>${date}</time>`,
  invitesToApply: (title: string) => `Zve vás k podání žádosti na nabídku <link>${title}</link>`,
  report: "Nahlásit tuto žádost",
  reportFrom: (organization: string) => ` od společnosti ${organization}`,
  descriptionFull:
    "Společnosti, které našly vaši kartu ve vyhledávání pracovníků, žádají o kontakt s vámi. Zobrazujete celý profil, takže vidí vaše jméno a dokumenty, ale ne kontaktní údaje.",
  descriptionCard:
    "Společnosti, které našly vaši kartu ve vyhledávání pracovníků, žádají o kontakt s vámi. Nevidí vaše jméno ani kontaktní údaje, pokud žádost nepřijmete.",
  emptyTitle: "Žádné žádosti o kontakt",
  emptyDescription: "Když vás společnost, která našla vaši kartu ve vyhledávání pracovníků, požádá o kontakt, žádost se objeví zde.",
  seeCard: "Zobrazit svou kartu ve vyhledávání pracovníků",
  waitingHeading: "Čekají na vaši odpověď",
  noneWaiting: "Na vaši odpověď nečeká žádná žádost.",
  acceptingFull: (organization: string) =>
    `Přijetím zahájíte konverzaci se společností ${organization}. Vaše kontaktní údaje zůstanou soukromé.`,
  acceptingCard: (organization: string) =>
    `Přijetím sdělíte své jméno a příjmení pouze společnosti ${organization} a zahájíte konverzaci. Vaše dokumenty zůstanou soukromé, dokud nepodáte žádost nebo je nenasdílíte.`,
  answerBy: (date: string) => `Odpovězte do <time>${date}</time>.`,
  earlierHeading: "Dřívější žádosti",
  openConversationWithCompany: (organization: string) => `Otevřít konverzaci se společností ${organization}`,
  orgDescription:
    "Žádosti, které vaše organizace poslala pracovníkům ve vyhledávání pracovníků. Jméno pracovníka se zobrazí až poté, co žádost přijme.",
  workerGone: "Pracovník již není vidět",
  sent: (date: string) => `Odesláno <time>${date}</time>`,
  sentByYou: (date: string) => `Odeslali jste <time>${date}</time>`,
  vacancy: (title: string) => `Nabídka práce: ${title}`,
  hiddenTitle: "Skryto při moderování.",
  hiddenBody: "Pracovník již tuto žádost nevidí a nemůže na ni odpovědět.",
  appeal: "Zobrazit důvody a jak podat odvolání",
  closesOn: (date: string) => `Žádost se uzavře <time>${date}</time>.`,
  openConversationWithWorker: (worker: string) => `Otevřít konverzaci: ${worker}`,
  filterLabel: "Filtrovat podle stavu",
  filters: { all: "Vše", pending: "Čekající", accepted: "Přijaté", declined: "Odmítnuté", expired: "Bez odpovědi", withdrawn: "Stažené" },
  emptyFiltered: "Žádné žádosti o kontakt s tímto stavem",
  emptyOrgTitle: "Zatím žádné žádosti o kontakt",
  emptyOrgDescription: "Pošlete žádost o kontakt z karty pracovníka ve vyhledávání pracovníků. Pracovník rozhodne, zda vám sdělí své jméno.",
  findWorkers: "Najít pracovníky",
  older: "Zobrazit starší žádosti",
  newest: "Zpět na nejnovější",
} satisfies Translation<typeof en>;
