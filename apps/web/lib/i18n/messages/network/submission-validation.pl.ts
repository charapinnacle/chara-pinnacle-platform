import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-validation";

export default {
  chooseStage: "Wybierz etap.",
  reasonAtLeast: (min: number) =>
    `Powód musi mieć co najmniej ${min} ${plural("pl", min, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
  enterNote: "Wpisz notatkę.",
  noteAtMost: (max: number) =>
    `Notatka może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}`,
} satisfies Translation<typeof en>;
