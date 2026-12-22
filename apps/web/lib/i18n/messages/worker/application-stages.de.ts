import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-stages";

export default {
  status: {
    applied: "Beworben",
    viewed: "Angesehen",
    shortlisted: "In der engeren Wahl",
    interview: "Vorstellungsgespräch",
    offer: "Angebot",
    hired: "Eingestellt",
    rejected: "Nicht ausgewählt",
    withdrawn: "Zurückgezogen",
  },
  formerCandidate: "Ehemaliger Bewerber",
  filter: { label: "Nach Phase filtern", all: "Alle Phasen", apply: "Filter anwenden" },
} satisfies Translation<typeof en>;
