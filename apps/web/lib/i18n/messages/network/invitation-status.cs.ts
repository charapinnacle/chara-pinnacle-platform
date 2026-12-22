import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-status";

export default {
  employer: {
    invited: "Pozváno",
    viewed: "Pozváno (zobrazeno)",
    accepted: "Přijato",
    declined: "Odmítnuto",
    responded: "Nabídka podána",
    withdrawn: "Staženo",
    expired: "Vypršelo",
  },
  partner: {
    invited: "Nová",
    viewed: "Bez odpovědi",
    accepted: "Přijata",
    declined: "Odmítnuta",
    responded: "Nabídka podána",
    withdrawn: "Stažena zaměstnavatelem",
    expired: "Vypršela",
  },
} satisfies Translation<typeof en>;
