import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./consents";

export default {
  useAs: (brand: string) => `Chcę korzystać z ${brand} jako`,
  createMyAccount: "Utwórz moje konto",
  tryAgain: "Spróbuj ponownie",
  saveFailed: "Nie udało się zapisać tego kroku. Spróbuj ponownie.",
  agreement: {
    accept: "Akceptuję: ",
    read: "zapoznałem(-am) się z: ",
    listComma: ", ",
    and: " i ",
    clauseComma: "; ",
    clauseAnd: "; ",
    age: "potwierdzam, że mam co najmniej 18 lat",
  },
  ageConfirmation: "Potwierdzam, że mam co najmniej 18 lat.",
  agreementRequired: "Zaakceptuj umowy, aby założyć konto.",
  documentChanged: "Dokument prawny został zmieniony. Odśwież stronę, aby zobaczyć aktualną wersję.",
  acceptDocument: (title: string) => `Akceptuję dokument „${title}”`,
  readDocument: (title: string) => `Zapoznałem(-am) się z dokumentem „${title}”`,
  acceptRequired: (title: string) => `Zaakceptuj dokument „${title}”, aby kontynuować.`,
  readRequired: (title: string) => `Potwierdź zapoznanie się z dokumentem „${title}”, aby kontynuować.`,
  ageRequired: "Potwierdź, że masz co najmniej 18 lat, aby założyć konto.",
  version: (version: string, date: string) => `Wersja ${version} · ${date}`,
  fullTextOf: (title: string) => `– dokument „${title}” (otwiera się w nowej karcie)`,
  partnerDraftNotice:
    "Projekt – jeszcze niezatwierdzony przez prawników. Niektóre z poniższych dokumentów dla partnerów są projektami; akceptujesz wyświetloną wersję.",
  englishOnly: "Dokumenty są w języku angielskim. Wiążący jest tekst angielski.",
  saving: "Zapisywanie...",
  couldNotSave: "Nie udało się zapisać odpowiedzi",
  couldNotSetUp: "Nie udało się przygotować konta",
  notSetUpYet: "Nie udało się jeszcze przygotować Twojego konta.",
  updatedTitle: "Zaktualizowane dokumenty",
  changedHeading: "Nasze dokumenty się zmieniły",
  changedLead: "Zaakceptuj aktualną wersję każdego z poniższych dokumentów, aby kontynuować.",
  acceptAndContinue: "Akceptuję i kontynuuję",
} satisfies Translation<typeof en>;
