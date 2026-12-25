import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./appeal-decision";

export default {
  words: {
    uphold: { open: "Palikti sprendimą galioti", title: "Palikti sprendimą galioti", confirm: "Palikti galioti", done: "Sprendimas paliktas galioti" },
    restore: { open: "Panaikinti sprendimą", title: "Panaikinti sprendimą", confirm: "Panaikinti sprendimą", done: "Sprendimas panaikintas" },
  },
  nothingChanges: "Niekas nesikeičia; sprendimas lieka galioti.",
  statementOfReasons: "Motyvai",
  reasonHint: (counter: string) => `Privaloma, nuo 10 iki 2000 simbolių. ${counter}. Apskundimą pateikęs asmuo šį tekstą gaus kartu su rezultatu.`,
  failure: "Sprendimas dėl apskundimo neišsaugotas",
} satisfies Translation<typeof en>;
