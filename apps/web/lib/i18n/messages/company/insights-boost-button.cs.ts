import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boost-button";

export default {
  couldNotStart: "Platbu se nepodařilo zahájit",
  opening: "Otevírá se platba...",
  boostProfile: "Zvýraznit profil",
  forDays: (days: number) => `na ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
} satisfies Translation<typeof en>;
