import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-status";

export default {
  employer: {
    invited: "Zaproszono",
    viewed: "Zaproszono (wyświetlone)",
    accepted: "Przyjęte",
    declined: "Odrzucone",
    responded: "Odpowiedziano",
    withdrawn: "Wycofane",
    expired: "Wygasłe",
  },
  partner: {
    invited: "Nowe",
    viewed: "Bez odpowiedzi",
    accepted: "Przyjęte",
    declined: "Odrzucone",
    responded: "Odpowiedziano",
    withdrawn: "Wycofane przez pracodawcę",
    expired: "Wygasłe",
  },
} satisfies Translation<typeof en>;
