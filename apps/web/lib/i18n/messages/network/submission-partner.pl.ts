import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-partner";

export default {
  title: "Zgłoszenia",
  description: "Kandydaci, których twoja firma chciała zgłosić pracodawcom, od najnowszych. Kandydat zostaje zgłoszony dopiero po wyrażeniu zgody.",
  candidates: "Kandydaci",
  submitCandidate: "Zgłoś kandydata",
  cannotSubmitMore: "Twoja firma nie może obecnie zgłosić więcej kandydatów do tego zapotrzebowania.",
  seeResponse: "Zobacz swoją odpowiedź",
  newIntro:
    "Kandydat otrzyma prośbę e-mailem i na swoim koncie pracownika albo zaproszenie do założenia konta. Nic nie trafia do pracodawcy, dopóki kandydat nie wyrazi zgody i nie wybierze dokumentów do udostępnienia.",
  usage: (used: number, limit: number) => `Wykorzystane zgłoszenia w tym miesiącu: ${formatCount(used, "pl")} z ${formatCount(limit, "pl")}`,
  seeRequirementCandidates: "Zobacz kandydatów do tego zapotrzebowania",
  cannotSubmit:
    "Twoja firma nie może obecnie zgłaszać kandydatów do tego zapotrzebowania: pracodawca musi wybrać twoją firmę albo pozwolić jej zgłaszać kandydatów, a zapotrzebowanie musi być otwarte.",
  emptyTitle: "Nie zgłoszono jeszcze żadnych kandydatów",
  emptyCanSubmit: "Poproś kandydata o zgodę na zgłoszenie. Pracodawca zobaczy kandydata po wyrażeniu przez niego zgody.",
  emptyCannotSubmit: "Gdy pracodawca wybierze twoją firmę albo pozwoli jej zgłaszać kandydatów, możesz prosić kandydatów o zgodę na zgłoszenie.",
  seeResponses: "Zobacz swoje odpowiedzi",
  cursorIgnored: "Ta strona już nie istnieje, więc pokazano najnowszych kandydatów.",
  count: (count: number) =>
    `${formatCount(count, "pl")} ${plural("pl", count, { one: "kandydat", few: "kandydaci", many: "kandydatów", other: "kandydata" })}`,
  newest: (count: number) => `Najnowsi kandydaci: ${formatCount(count, "pl")}`,
  hidden: "Ukryte przez moderację",
  hiddenEffect: "Pracodawca nie widzi już tego kandydata.",
  seeReasons: "Zobacz powody i sposób odwołania",
  yourNote: (note: string) => `Twoja notatka: ${note}`,
  stagesOf: (name: string) => `Etapy: ${name}`,
  stagesOfCandidate: "Etapy kandydata",
  showMore: "Pokaż więcej kandydatów",
  firstPage: "Wróć do pierwszej strony",
  nextSteps: {
    awaiting_candidate: "Kandydat jeszcze nie odpowiedział. Nic nie trafia do pracodawcy przed wyrażeniem zgody.",
    declined_by_candidate: "Kandydat odmówił. Nic nie zostało udostępnione pracodawcy.",
    expired: "Kandydat nie odpowiedział w terminie. Nic nie zostało udostępnione pracodawcy.",
    submitted: "Kandydat wyraził zgodę. Pracodawca widzi profil i dokumenty wybrane przez kandydata.",
    viewed: "Pracodawca otworzył profil kandydata.",
    shortlisted: "Pracodawca umieścił kandydata na krótkiej liście.",
    interview: "Pracodawca prowadzi rozmowę kwalifikacyjną z kandydatem.",
    offer: "Pracodawca składa kandydatowi ofertę.",
    hired: "Pracodawca oznaczył kandydata jako zatrudnionego.",
    rejected: "Pracodawca nie wybrał kandydata.",
    withdrawn: "Kandydat się wycofał. Pracodawca nie może już otwierać dokumentów.",
  },
  closedNextStep:
    "Zgłaszanie kandydatów do tego zapotrzebowania jest zamknięte dla twojej firmy, więc prośba wygasła przed odpowiedzią kandydata. Nic nie zostało udostępnione pracodawcy.",
} satisfies Translation<typeof en>;
