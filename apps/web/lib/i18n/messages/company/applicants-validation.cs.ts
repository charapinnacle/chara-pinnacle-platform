import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-validation";

export default {
  chooseStage: "Vyberte fázi.",
  chooseReason: "Vyberte důvod.",
  enterReason: "Zadejte důvod.",
  reasonMin: (min: number) =>
    `Důvod musí mít alespoň ${min} ${plural("cs", min, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
  noteMax: (max: number) =>
    `Poznámka může mít nejvýše ${max} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
  selectionRange: (max: number) => `Vyberte 1 až ${max} uchazečů`,
  enterNote: "Zadejte poznámku.",
  declineReasons: {
    position_filled: "Pozice je obsazena",
    qualifications_not_matching: "Kvalifikace neodpovídá požadavkům této pozice",
    other: "Jiný",
  },
} satisfies Translation<typeof en>;
