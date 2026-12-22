import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-present";

export default {
  contexts: {
    application: "Aplikacja",
    candidate_submission: "Zgłoszenie kandydatów",
    requirement_invitation: "Zaproszenie",
    partner_response: "Odpowiedź",
    contact_request: "Prośba o kontakt",
    inquiry: "Zapytanie",
    partner_inquiry: "Zapytanie partnera",
  },
  contextLinks: {
    application: "Otwórz aplikację",
    candidate_submission: "Otwórz zgłoszenie kandydatów",
    requirement_invitation: "Otwórz zapotrzebowanie",
    partner_response: "Otwórz odpowiedź",
    contact_request: "Otwórz prośbę o kontakt",
    inquiry: "Otwórz zapytanie",
    partner_inquiry: "Otwórz zapytanie",
  },
  openInvitation: "Otwórz zaproszenie",
  readOnly: {
    closedTitle: "Ta rozmowa jest zamknięta dla nowych wiadomości",
    blockedByMeTitle: "Rozmowa zablokowana przez ciebie",
    blockedByMeNext: "Żadna ze stron nie może wysyłać wiadomości, dopóki jej nie odblokujesz. Historia pozostaje tutaj.",
    blockedNext: "Zamknął ją jeden z uczestników. Nadal możesz czytać historię.",
    suspendedTitle: "Brak nowych wiadomości, dopóki organizacja w tej rozmowie jest zawieszona",
    suspendedNext: "Wiadomości będzie można znowu wysyłać po przywróceniu organizacji. Historia pozostaje tutaj.",
    workerClosedNext:
      "Rozmowę zamknięto po twoim wycofaniu się lub zamknięciu konta. Aby porozmawiać z pracodawcą, aplikuj ponownie. Historia pozostaje tutaj.",
    organizationClosedNext: "Kandydat wycofał się lub zamknął konto. Nadal możesz czytać historię.",
  },
  you: "Ty",
  deletedUser: "Usunięty użytkownik",
  formerMember: "Były członek",
} satisfies Translation<typeof en>;
