import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review-controls";

export default {
  checklist: "Lista kontrolna sprawdzenia",
  staffChecks: {
    legalEntity: "Podmiot prawny zgodny z rejestrem publicznym",
    website: "Strona internetowa należy do firmy",
    licences: "Licencje sprawdzone",
  },
  checklistRequired: "Przed zatwierdzeniem zaznacz wszystkie punkty listy kontrolnej.",
  decisions: {
    approve: {
      open: "Zatwierdź i dodaj do listy",
      title: "Dodaj partnera do listy",
      confirm: "Dodaj partnera",
      audience: "Zapisywane w historii sprawdzenia. Firma dowie się, że została dodana do listy, ale bez tego powodu.",
    },
    request_info: {
      open: "Poproś o informacje",
      title: "Prośba o informacje",
      confirm: "Wyślij prośbę",
      audience: "Firma przeczyta tę wiadomość razem z ponownie otwartym krokiem.",
    },
    decline: {
      open: "Odrzuć",
      title: "Odrzuć partnera",
      confirm: "Odrzuć partnera",
      audience: "Firma przeczyta to uzasadnienie. Odrzucenie jest ostateczne.",
    },
  },
  notSaved: "Decyzja nie została zapisana",
  stepToReopen: "Krok do ponownego otwarcia",
  chooseAStep: "Wybierz krok",
  messageToCompany: "Wiadomość do firmy",
  reasonRequired: (max: number) => `Wymagane, od 10 do ${max} znaków.`,
  couldNotOpenFile: "Nie udało się otworzyć pliku",
  fileOpening: "Plik się otwiera",
  openEvidence: "Otwórz dowód",
  openEvidenceFor: (country: string) => `Otwórz dowód (kraj: ${country})`,
} satisfies Translation<typeof en>;
