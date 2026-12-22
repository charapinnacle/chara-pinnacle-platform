import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import type { en } from "./invitation-inbox";

export default {
  title: "Zaproszenia",
  description:
    "Zapotrzebowania kadrowe, do których pracodawcy zaprosili twoją firmę, od najnowszych. Otwórz jedno z nich, aby je przeczytać i przyjąć lub odrzucić zaproszenie.",
  filterByStatus: "Filtruj według statusu",
  all: "Wszystkie",
  noneWithStatus: (status: string) => `Brak zaproszeń o statusie: ${status}`,
  showAll: "Pokaż wszystkie zaproszenia",
  noneYet: "Brak zaproszeń",
  noneYetDescription:
    "Pracodawcy zapraszają widoczne w katalogu agencje rekrutacyjne i agencje pracy tymczasowej do swoich zapotrzebowań kadrowych. Właściciele i administratorzy twojej firmy dostają e-mail, gdy przyjdzie zaproszenie.",
  pageGone: "Ta strona już nie istnieje, więc wyświetlane są najnowsze zaproszenia.",
  shown: (count: number) => `Wyświetlone zaproszenia: ${formatCount(count, "pl")}`,
  shownMore: (count: number) => `Wyświetlone zaproszenia: ${formatCount(count, "pl")}, więcej na następnej stronie`,
  starts: (date: string) => `Początek: <time>${date}</time>`,
  invited: (date: string) => `Zaproszono: <time>${date}</time>`,
  showMore: "Pokaż więcej zaproszeń",
  firstPage: "Wróć do pierwszej strony",
  metaTitle: "Zaproszenie",
  invitedYourCompany: (employer: string, date: string) =>
    `Pracodawca <employer>${employer}</employer> zaprosił twoją firmę dnia <time>${date}</time>.`,
  status: "Status",
  answered: (date: string) => `Odpowiedziano: <time>${date}</time>`,
  nextSteps: {
    invited: "Przeczytaj zapotrzebowanie, a następnie przyjmij lub odrzuć zaproszenie. Pracodawca widzi twoją odpowiedź.",
    viewed: "Przeczytaj zapotrzebowanie, a następnie przyjmij lub odrzuć zaproszenie. Pracodawca widzi twoją odpowiedź.",
    accepted: "Twoja firma przyjęła to zaproszenie i pracodawca to widzi. Wyślij odpowiedź ze swoją propozycją.",
    declined: "Twoja firma odrzuciła to zaproszenie. Pracodawca widzi twoją odpowiedź i powód.",
    responded: "Twoja firma odpowiedziała na to zaproszenie. Otwórz odpowiedź, aby ją przeczytać, zmienić lub wycofać.",
    withdrawn: "Pracodawca wycofał to zaproszenie, więc nie można już na nie odpowiedzieć.",
    expired: "Zapotrzebowanie zostało zamknięte przed odpowiedzią na zaproszenie, więc zaproszenie wygasło.",
  },
  yourReason: (reason: string) => `Twój powód: ${reason}`,
  requirementNotOpen: (status: string) => `Status zapotrzebowania: ${status}, więc partnerzy nie mogą teraz na nie odpowiadać.`,
  requirementStatusInSentence: requirementLabels("pl").status,
  changesTitle: "Zmiany od zaproszenia",
  changesIntro: "Zmiany zapisane przez pracodawcę w tym zapotrzebowaniu od zaproszenia twojej firmy, z wartościami przed i po.",
  changesEmpty: "Pracodawca nie zmienił zapotrzebowania od zaproszenia twojej firmy.",
  theRequirement: "Zapotrzebowanie",
  closedNotice: "To zaproszenie jest zamknięte, więc widoczny jest tylko jego tytuł i pracodawca.",
  backToInvitations: "Wróć do zaproszeń",
  respondMetaTitle: "Odpowiedz na zaproszenie",
  respondTitle: "Odpowiedz na to zaproszenie",
  respondCrumb: "Odpowiedz",
} satisfies Translation<typeof en>;
