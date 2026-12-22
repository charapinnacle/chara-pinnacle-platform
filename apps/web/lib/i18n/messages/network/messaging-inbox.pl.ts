import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-inbox";

export default {
  messages: "Wiadomości",
  conversation: "Rozmowa",
  workerDescription: "Twoje rozmowy z pracodawcami, od najnowszej wiadomości.",
  organizationDescription: "Rozmowy twojej organizacji, od najnowszej wiadomości. Czytają je i piszą w nich wszyscy członkowie.",
  filterLabel: "Filtruj według kontekstu",
  all: "Wszystkie",
  filters: {
    application: "Aplikacje",
    candidate_submission: "Zgłoszenia kandydatów",
    requirement_invitation: "Zaproszenia",
    partner_response: "Odpowiedzi",
    contact_request: "Prośby o kontakt",
    inquiry: "Zapytania",
    partner_inquiry: "Zapytania partnerów",
  },
  emptyFilter: {
    application: "Brak rozmów o aplikacjach",
    candidate_submission: "Brak rozmów o zgłoszeniach kandydatów",
    requirement_invitation: "Brak rozmów o zaproszeniach",
    partner_response: "Brak rozmów o odpowiedziach",
    contact_request: "Brak rozmów o prośbach o kontakt",
    inquiry: "Brak rozmów o zapytaniach",
    partner_inquiry: "Brak rozmów o zapytaniach partnerów",
  },
  noMore: "Nie ma więcej rozmów",
  backToNewest: "Wróć do najnowszych rozmów",
  showAll: "Pokaż wszystkie rozmowy",
  noneYet: "Nie ma jeszcze rozmów",
  start: {
    worker:
      "Rozmowa zaczyna się, gdy pracodawca napisze do ciebie w sprawie jednej z twoich aplikacji lub zatwierdzonego przez ciebie zgłoszenia albo gdy ty napiszesz do niego z tego miejsca.",
    employer:
      "Rozmowa zaczyna się, gdy twój zespół lub druga strona wybierze „Napisz” przy aplikacji, zatwierdzonym zgłoszeniu kandydatów, przyjętym zaproszeniu lub odpowiedzi.",
    partner:
      "Rozmowa zaczyna się, gdy twój zespół lub pracodawca wybierze „Napisz” przy przyjętym przez ciebie zaproszeniu lub wysłanej odpowiedzi albo gdy firma wyśle zapytanie.",
  },
  older: "Starsze rozmowy",
  submitCandidate: "Zgłoś kandydata",
  reportFee: "Zgłoś żądanie opłaty",
} satisfies Translation<typeof en>;
