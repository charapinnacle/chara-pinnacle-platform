import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./withdraw-application";

export default {
  button: "Bewerbung zurückziehen",
  dialogTitle: "Diese Bewerbung zurückziehen?",
  summary: (job: string, employer: string) => `Ihre Bewerbung für die Stelle ${job} bei ${employer}.`,
  consequence: "Der Arbeitgeber verliert sofort den Zugriff auf Ihre Dokumente. Sie können sich erneut bewerben, solange die Stelle offen ist.",
  cancel: "Abbrechen",
  withdraw: "Zurückziehen",
  withdrawing: "Wird zurückgezogen",
  withdrawn: "Bewerbung zurückgezogen",
  notWithdrawn: "Die Bewerbung wurde nicht zurückgezogen",
} satisfies Translation<typeof en>;
