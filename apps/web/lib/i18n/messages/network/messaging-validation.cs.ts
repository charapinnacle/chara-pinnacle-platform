import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-validation";

export default {
  required: "Napište zprávu.",
  tooLong: (max: number) =>
    `Zpráva může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
  noControlCharacters: "Odstraňte speciální znaky.",
} satisfies Translation<typeof en>;
