import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-validation";

export default {
  chooseStage: "Pasirinkite etapą.",
  chooseReason: "Pasirinkite priežastį.",
  enterReason: "Įveskite priežastį.",
  reasonMin: (min: number) =>
    `Priežastis turi būti ne trumpesnė nei ${min} ${plural("lt", min, { one: "simbolis", few: "simboliai", many: "simbolio", other: "simbolių" })}`,
  noteMax: (max: number) =>
    `Pastaba turi būti ne ilgesnė nei ${max} ${plural("lt", max, { one: "simbolis", few: "simboliai", many: "simbolio", other: "simbolių" })}`,
  selectionRange: (max: number) => `Pasirinkite nuo 1 iki ${max} kandidatų`,
  enterNote: "Įveskite pastabą.",
  declineReasons: {
    position_filled: "Pozicija jau užimta",
    qualifications_not_matching: "Kvalifikacija neatitinka šios pareigybės reikalavimų",
    other: "Kita",
  },
} satisfies Translation<typeof en>;
