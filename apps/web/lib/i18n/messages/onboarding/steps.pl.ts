import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./steps";

export default {
  journeys: {
    company: ["Firma", "Bezpieczeństwo", "Gotowe"],
    partner: ["Firma", "Gdzie działasz", "Co oferujesz", "Zobowiązania", "Bezpieczeństwo", "Gotowe"],
    worker: ["Twój profil", "Gotowe"],
  },
  partnerHints: [
    "Nazwa, kraj i rejestracja",
    "Kraje, z którymi współpracujesz",
    "Zawody i sposób rekrutacji",
    "Zobowiązanie „płaci pracodawca”",
    "Weryfikacja dwuetapowa",
    "Wysłanie do sprawdzenia",
  ],
  stepOf: (step: number, total: number) => `Krok ${step} z ${total}: `,
  done: "ukończono",
  moreInformationRequested: "Potrzebne dodatkowe informacje",
  moreInformationRequestedNote: "potrzebne dodatkowe informacje",
  settingUp: "Konfiguracja konta",
  eachStepSaved: "Każdy krok zapisuje się, gdy przechodzisz dalej. Nasz zespół sprawdza firmę, zanim pojawi się na liście.",
} satisfies Translation<typeof en>;
