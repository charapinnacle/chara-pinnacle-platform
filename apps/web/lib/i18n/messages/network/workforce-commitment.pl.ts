import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-commitment";

export default {
  label: "Nie pobieramy od pracowników żadnych opłat rekrutacyjnych ani związanych z nimi kosztów",
  required: "Potwierdź zobowiązanie, aby kontynuować.",
  workersNeverPay: `Pracownicy nigdy nie płacą za znalezienie pracy przez ${BRAND_NAME}`,
  blocked: {
    ownerOutdated:
      "Zobowiązanie „płaci pracodawca” zmieniło się. Zaakceptuj zaktualizowaną wersję, aby twoja firma mogła znów odpowiadać na zlecenia rekrutacyjne i zgłaszać kandydatów.",
    owner: "Zaakceptuj zobowiązanie „płaci pracodawca”, aby twoja firma mogła odpowiadać na zlecenia rekrutacyjne i zgłaszać kandydatów.",
    memberOutdated:
      "Właściciel musi zaakceptować zaktualizowane zobowiązanie, zanim będzie można odpowiadać na zlecenia rekrutacyjne lub zgłaszać kandydatów.",
    member:
      "Właściciel musi zaakceptować zobowiązanie „płaci pracodawca”, zanim będzie można odpowiadać na zlecenia rekrutacyjne lub zgłaszać kandydatów.",
  },
  draft: "Projekt",
  version: (version: number, date: string) => `Wersja ${version} · ${date}`,
  whatChanged: "Co się zmieniło:",
  fullTextOf: (title: string) => `– dokument „${title}” (otwiera się w nowej karcie)`,
  failureTitle: "Nie udało się zaakceptować zobowiązania",
  saving: "Zapisywanie...",
  accept: "Zaakceptuj zobowiązanie",
  acceptAndContinue: "Zaakceptuj i kontynuuj",
  accepted: "Zobowiązanie zaakceptowane",
  acceptedDescription: "Twoja firma może znów odpowiadać na zlecenia rekrutacyjne i zgłaszać kandydatów.",
  reviewAndAccept: "Przejrzyj i zaakceptuj",
  changedTitle: "Zobowiązanie „płaci pracodawca” zmieniło się",
  acceptTitle: "Zaakceptuj zobowiązanie „płaci pracodawca”",
  meta: (title: string, version: number, date: string) => `${title}, wersja ${version} · ${date}`,
  metaDraft: (title: string, version: number, date: string) =>
    `${title}, wersja ${version} · ${date} · Projekt – jeszcze niezatwierdzony przez prawnika`,
  untilAccepted: "Dopóki go nie zaakceptujesz, twoja firma nie może odpowiadać na zlecenia rekrutacyjne ani zgłaszać kandydatów.",
  notNow: "Nie teraz",
  releaseOff: "Rejestracja agencji rekrutacyjnych i agencji pracy tymczasowej jest obecnie zamknięta.",
  suspended: "Ta organizacja jest zawieszona, więc nie można zaakceptować zobowiązania.",
  changed: "Zobowiązanie zmieniło się od otwarcia tej strony. Odśwież stronę, aby przeczytać aktualną wersję.",
} satisfies Translation<typeof en>;
