import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-validation";

export default {
  chooseStage: "Wybierz etap.",
  chooseReason: "Wybierz powód.",
  enterReason: "Podaj powód.",
  reasonMin: (min: number) =>
    `Powód musi mieć co najmniej ${min} ${plural("pl", min, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
  noteMax: (max: number) =>
    `Notatka może mieć najwyżej ${max} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
  selectionRange: (max: number) => `Zaznacz od 1 do ${max} kandydatów`,
  enterNote: "Wpisz notatkę.",
  declineReasons: {
    position_filled: "Stanowisko zostało obsadzone",
    qualifications_not_matching: "Kwalifikacje nie odpowiadają wymaganiom tego stanowiska",
    other: "Inny",
  },
} satisfies Translation<typeof en>;
