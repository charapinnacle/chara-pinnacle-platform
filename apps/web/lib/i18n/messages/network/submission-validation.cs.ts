import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-validation";

export default {
  chooseStage: "Vyberte fázi.",
  reasonAtLeast: (min: number) =>
    `Důvod musí mít alespoň ${min} ${plural("cs", min, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
  enterNote: "Zadejte poznámku.",
  noteAtMost: (max: number) =>
    `Poznámka může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}`,
} satisfies Translation<typeof en>;
