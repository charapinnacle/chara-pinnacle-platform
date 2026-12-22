import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./step-controls";

export default {
  back: "Wstecz",
  reviewChecksHeading: "Co sprawdza nasz zespół",
  submit: {
    failureTitle: "Nie udało się wysłać firmy do sprawdzenia",
    submitting: "Wysyłanie...",
    submitAgain: "Wyślij ponownie do sprawdzenia",
    submit: "Wyślij do sprawdzenia",
  },
} satisfies Translation<typeof en>;
