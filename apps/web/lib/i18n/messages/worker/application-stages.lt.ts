import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-stages";

export default {
  status: {
    applied: "Pateikta",
    viewed: "Peržiūrėta",
    shortlisted: "Trumpajame sąraše",
    interview: "Pokalbis",
    offer: "Pasiūlymas",
    hired: "Įdarbinta",
    rejected: "Neatrinkta",
    withdrawn: "Atsiimta",
  },
  formerCandidate: "Buvęs kandidatas",
  filter: { label: "Filtruoti pagal etapą", all: "Visi etapai", apply: "Taikyti filtrą" },
} satisfies Translation<typeof en>;
