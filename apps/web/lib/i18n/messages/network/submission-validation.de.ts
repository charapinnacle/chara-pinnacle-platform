import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-validation";

export default {
  chooseStage: "Wählen Sie eine Phase.",
  reasonAtLeast: (min: number) => `Geben Sie einen Grund mit mindestens ${min} Zeichen ein`,
  enterNote: "Geben Sie eine Notiz ein.",
  noteAtMost: (max: number) => `Die Notiz darf höchstens ${formatCount(max, "de")} Zeichen lang sein`,
} satisfies Translation<typeof en>;
