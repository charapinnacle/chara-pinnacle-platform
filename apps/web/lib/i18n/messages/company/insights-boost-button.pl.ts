import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boost-button";

export default {
  couldNotStart: "Nie udało się rozpocząć płatności",
  opening: "Otwieranie płatności...",
  boostProfile: "Wyróżnij profil",
  forDays: (days: number) => `na ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}`,
} satisfies Translation<typeof en>;
