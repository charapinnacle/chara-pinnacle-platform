import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-validation";

export default {
  required: "Napisz wiadomość.",
  tooLong: (max: number) =>
    `Wiadomość może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
  noControlCharacters: "Usuń znaki specjalne.",
} satisfies Translation<typeof en>;
