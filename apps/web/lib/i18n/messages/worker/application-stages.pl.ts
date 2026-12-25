import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-stages";

export default {
  status: {
    applied: "Wysłana",
    viewed: "Wyświetlona",
    shortlisted: "Na krótkiej liście",
    interview: "Rozmowa kwalifikacyjna",
    offer: "Oferta",
    hired: "Zatrudnienie",
    rejected: "Nie wybrano",
    withdrawn: "Wycofana",
  },
  formerCandidate: "Były kandydat",
  filter: { label: "Filtruj według etapu", all: "Wszystkie etapy", apply: "Zastosuj filtr" },
} satisfies Translation<typeof en>;
