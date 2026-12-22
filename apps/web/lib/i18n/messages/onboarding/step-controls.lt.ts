import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./step-controls";

export default {
  back: "Atgal",
  reviewChecksHeading: "Ką tikrina mūsų komanda",
  submit: {
    failureTitle: "Nepavyko pateikti jūsų įmonės peržiūrai",
    submitting: "Pateikiama...",
    submitAgain: "Pateikti peržiūrai dar kartą",
    submit: "Pateikti peržiūrai",
  },
} satisfies Translation<typeof en>;
