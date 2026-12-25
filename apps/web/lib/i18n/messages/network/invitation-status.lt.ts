import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-status";

export default {
  employer: {
    invited: "Pakviesta",
    viewed: "Pakviesta (peržiūrėta)",
    accepted: "Priimta",
    declined: "Atmesta",
    responded: "Atsakymas pateiktas",
    withdrawn: "Atsiimta",
    expired: "Nebegalioja",
  },
  partner: {
    invited: "Naujas",
    viewed: "Neatsakytas",
    accepted: "Priimtas",
    declined: "Atmestas",
    responded: "Atsakymas pateiktas",
    withdrawn: "Darbdavys atsiėmė",
    expired: "Nebegalioja",
  },
} satisfies Translation<typeof en>;
