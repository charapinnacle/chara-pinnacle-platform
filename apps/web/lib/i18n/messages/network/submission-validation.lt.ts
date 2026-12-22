import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-validation";

export default {
  chooseStage: "Pasirinkite etapą.",
  reasonAtLeast: (min: number) => `Įveskite priežastį (mažiausiai ${min} simb.)`,
  enterNote: "Įveskite pastabą.",
  noteAtMost: (max: number) => `Pastaboje gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
} satisfies Translation<typeof en>;
