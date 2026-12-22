import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-stages";

export default {
  status: {
    applied: "Odeslaná",
    viewed: "Zobrazená",
    shortlisted: "V užším výběru",
    interview: "Pohovor",
    offer: "Nabídka",
    hired: "Přijetí",
    rejected: "Nevybráno",
    withdrawn: "Stažená",
  },
  formerCandidate: "Bývalý uchazeč",
  filter: { label: "Filtrovat podle fáze", all: "Všechny fáze", apply: "Použít filtr" },
} satisfies Translation<typeof en>;
