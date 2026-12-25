import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-partner";

export default {
  title: "Předložení kandidátů",
  description: "Kandidáti, které vaše společnost požádala o předložení zaměstnavatelům, od nejnovějších. Kandidát je předložen, až když to schválí.",
  candidates: "Kandidáti",
  submitCandidate: "Předložit kandidáta",
  cannotSubmitMore: "Vaše společnost teď nemůže k tomuto požadavku předložit další kandidáty.",
  seeResponse: "Zobrazit vaši nabídku",
  newIntro:
    "Kandidát dostane žádost e-mailem a ve svém účtu pracovníka, nebo pozvánku k jeho založení. Zaměstnavatel nic nedostane, dokud kandidát neschválí a nevybere, které dokumenty sdílet.",
  usage: (used: number, limit: number) => `Využitá předložení tento měsíc: ${formatCount(used, "cs")} z ${formatCount(limit, "cs")}`,
  seeRequirementCandidates: "Zobrazit kandidáty k tomuto požadavku",
  cannotSubmit:
    "Vaše společnost teď nemůže k tomuto požadavku předkládat kandidáty: zaměstnavatel musí vaši společnost vybrat nebo jí předkládání kandidátů povolit a požadavek musí být otevřený.",
  emptyTitle: "Zatím nebyli předloženi žádní kandidáti",
  emptyCanSubmit: "Požádejte kandidáta o svolení k předložení. Zaměstnavatel kandidáta uvidí, až to schválí.",
  emptyCannotSubmit: "Až zaměstnavatel vaši společnost vybere nebo jí předkládání kandidátů povolí, můžete kandidáty požádat o svolení k předložení.",
  seeResponses: "Zobrazit vaše nabídky",
  cursorIgnored: "Tato stránka už neexistuje, a proto se zobrazují nejnovější kandidáti.",
  count: (count: number) =>
    `${formatCount(count, "cs")} ${plural("cs", count, { one: "kandidát", few: "kandidáti", many: "kandidáta", other: "kandidátů" })}`,
  newest: (count: number) => `Nejnovější kandidáti: ${formatCount(count, "cs")}`,
  hidden: "Skryto moderací",
  hiddenEffect: "Zaměstnavatel tohoto kandidáta už nevidí.",
  seeReasons: "Zobrazit důvody a jak se odvolat",
  yourNote: (note: string) => `Vaše poznámka: ${note}`,
  stagesOf: (name: string) => `Fáze: ${name}`,
  stagesOfCandidate: "Fáze kandidáta",
  showMore: "Zobrazit další kandidáty",
  firstPage: "Zpět na první stránku",
  nextSteps: {
    awaiting_candidate: "Kandidát zatím neodpověděl. Zaměstnavatel nic nedostane, dokud kandidát neschválí.",
    declined_by_candidate: "Kandidát odmítl. Se zaměstnavatelem se nic nesdílelo.",
    expired: "Kandidát neodpověděl včas. Se zaměstnavatelem se nic nesdílelo.",
    submitted: "Kandidát schválil. Zaměstnavatel vidí profil a dokumenty, které kandidát vybral.",
    viewed: "Zaměstnavatel otevřel profil kandidáta.",
    shortlisted: "Zaměstnavatel zařadil kandidáta do užšího výběru.",
    interview: "Zaměstnavatel vede s kandidátem pohovor.",
    offer: "Zaměstnavatel dává kandidátovi nabídku.",
    hired: "Zaměstnavatel označil kandidáta jako přijatého.",
    rejected: "Zaměstnavatel kandidáta nevybral.",
    withdrawn: "Kandidát se stáhl. Zaměstnavatel už nemůže otevírat dokumenty.",
  },
  closedNextStep:
    "Předkládání kandidátů k tomuto požadavku je pro vaši společnost uzavřené, a proto žádost skončila dřív, než kandidát odpověděl. Se zaměstnavatelem se nic nesdílelo.",
} satisfies Translation<typeof en>;
