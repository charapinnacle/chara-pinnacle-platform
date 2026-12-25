import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boost-button";

export default {
  couldNotStart: "Die Zahlung konnte nicht gestartet werden",
  opening: "Zahlung wird geöffnet...",
  boostProfile: "Profil hervorheben",
  forDays: (days: number) => `für ${days} ${plural("de", days, { one: "Tag", other: "Tage" })}`,
} satisfies Translation<typeof en>;
