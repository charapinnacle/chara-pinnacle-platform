import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-status";

export default {
  employer: {
    invited: "Eingeladen",
    viewed: "Eingeladen (gesehen)",
    accepted: "Angenommen",
    declined: "Abgelehnt",
    responded: "Angebot abgegeben",
    withdrawn: "Zurückgezogen",
    expired: "Abgelaufen",
  },
  partner: {
    invited: "Neu",
    viewed: "Nicht beantwortet",
    accepted: "Angenommen",
    declined: "Abgelehnt",
    responded: "Angebot abgegeben",
    withdrawn: "Vom Arbeitgeber zurückgezogen",
    expired: "Abgelaufen",
  },
} satisfies Translation<typeof en>;
