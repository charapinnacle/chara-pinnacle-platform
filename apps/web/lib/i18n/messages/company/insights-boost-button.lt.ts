import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boost-button";

export default {
  couldNotStart: "Nepavyko pradėti mokėjimo",
  opening: "Atidaromas mokėjimas...",
  boostProfile: "Iškelti profilį",
  forDays: (days: number) => `${days} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
} satisfies Translation<typeof en>;
