import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./step-controls";

export default {
  back: "Zurück",
  reviewChecksHeading: "Was unser Team prüft",
  submit: {
    failureTitle: "Ihr Unternehmen konnte nicht zur Prüfung eingereicht werden",
    submitting: "Wird eingereicht...",
    submitAgain: "Erneut zur Prüfung einreichen",
    submit: "Zur Prüfung einreichen",
  },
} satisfies Translation<typeof en>;
