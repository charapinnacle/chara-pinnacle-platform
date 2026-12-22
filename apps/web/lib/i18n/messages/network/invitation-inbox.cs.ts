import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import type { en } from "./invitation-inbox";

export default {
  title: "Pozvánky",
  description:
    "Požadavky na pracovní sílu, ke kterým zaměstnavatelé pozvali vaši společnost, od nejnovějších. Otevřete požadavek, přečtěte si ho a pozvánku přijměte, nebo odmítněte.",
  filterByStatus: "Filtrovat podle stavu",
  all: "Vše",
  noneWithStatus: (status: string) => `Žádné pozvánky se stavem: ${status}`,
  showAll: "Zobrazit všechny pozvánky",
  noneYet: "Zatím žádné pozvánky",
  noneYetDescription:
    "Zaměstnavatelé zvou uvedené náborové společnosti a agentury práce ke svým požadavkům na pracovní sílu. Vlastníci a správci vaší společnosti dostanou e-mail, jakmile pozvánka přijde.",
  pageGone: "Tato stránka už neexistuje, proto se zobrazují nejnovější pozvánky.",
  shown: (count: number) => `Zobrazené pozvánky: ${formatCount(count, "cs")}`,
  shownMore: (count: number) => `Zobrazené pozvánky: ${formatCount(count, "cs")}, další na následující stránce`,
  starts: (date: string) => `Nástup: <time>${date}</time>`,
  invited: (date: string) => `Pozváno: <time>${date}</time>`,
  showMore: "Zobrazit další pozvánky",
  firstPage: "Zpět na první stránku",
  metaTitle: "Pozvánka",
  invitedYourCompany: (employer: string, date: string) =>
    `Zaměstnavatel <employer>${employer}</employer> pozval vaši společnost dne <time>${date}</time>.`,
  status: "Stav",
  answered: (date: string) => `Zodpovězeno: <time>${date}</time>`,
  nextSteps: {
    invited: "Přečtěte si požadavek a pak pozvánku přijměte, nebo odmítněte. Zaměstnavatel vaši odpověď uvidí.",
    viewed: "Přečtěte si požadavek a pak pozvánku přijměte, nebo odmítněte. Zaměstnavatel vaši odpověď uvidí.",
    accepted: "Tuto pozvánku jste přijali a zaměstnavatel to vidí. Odešlete svou nabídku s vaším návrhem.",
    declined: "Tuto pozvánku jste odmítli. Zaměstnavatel vidí vaši odpověď i důvod.",
    responded: "Na tuto pozvánku jste podali nabídku. Otevřete ji, abyste si ji přečetli, změnili nebo stáhli.",
    withdrawn: "Zaměstnavatel tuto pozvánku stáhl, takže na ni už nelze odpovědět.",
    expired: "Požadavek byl uzavřen dřív, než jste na pozvánku odpověděli, takže pozvánka vypršela.",
  },
  yourReason: (reason: string) => `Váš důvod: ${reason}`,
  requirementNotOpen: (status: string) => `Stav požadavku: ${status}, takže partneři na něj teď nemohou podávat nabídky.`,
  requirementStatusInSentence: requirementLabels("cs").status,
  changesTitle: "Změny od pozvání",
  changesIntro: "Změny, které zaměstnavatel v tomto požadavku uložil od pozvání vaší společnosti, s hodnotami před a po.",
  changesEmpty: "Zaměstnavatel požadavek od pozvání vaší společnosti nezměnil.",
  theRequirement: "Požadavek",
  closedNotice: "Tato pozvánka je uzavřená, proto se zobrazuje jen její název a zaměstnavatel.",
  backToInvitations: "Zpět na pozvánky",
  respondMetaTitle: "Podat nabídku na pozvánku",
  respondTitle: "Podat nabídku na tuto pozvánku",
  respondCrumb: "Podat nabídku",
} satisfies Translation<typeof en>;
