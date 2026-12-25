import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./step-controls";

export default {
  back: "Zpět",
  reviewChecksHeading: "Co kontroluje náš tým",
  submit: {
    failureTitle: "Společnost se nepodařilo odeslat ke kontrole",
    submitting: "Odesílání...",
    submitAgain: "Znovu odeslat ke kontrole",
    submit: "Odeslat ke kontrole",
  },
} satisfies Translation<typeof en>;
