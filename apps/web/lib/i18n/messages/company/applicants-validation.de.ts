import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-validation";

export default {
  chooseStage: "Wählen Sie eine Phase.",
  chooseReason: "Wählen Sie einen Grund.",
  enterReason: "Geben Sie einen Grund ein.",
  reasonMin: (min: number) => `Der Grund muss mindestens ${min} Zeichen lang sein`,
  noteMax: (max: number) => `Die Notiz darf höchstens ${max} Zeichen lang sein`,
  selectionRange: (max: number) => `Wählen Sie zwischen 1 und ${max} Bewerbern aus`,
  enterNote: "Geben Sie eine Notiz ein.",
  declineReasons: {
    position_filled: "Stelle bereits besetzt",
    qualifications_not_matching: "Die Qualifikationen entsprechen nicht den Anforderungen dieser Stelle",
    other: "Sonstiges",
  },
} satisfies Translation<typeof en>;
