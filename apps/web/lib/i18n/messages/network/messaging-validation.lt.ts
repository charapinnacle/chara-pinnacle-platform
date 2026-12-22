import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-validation";

export default {
  required: "Parašykite žinutę.",
  tooLong: (max: number) =>
    `Žinutėje gali būti daugiausia ${formatCount(max, "lt")} ${plural("lt", max, { one: "simbolis", few: "simboliai", many: "simbolio", other: "simbolių" })}.`,
  noControlCharacters: "Pašalinkite specialiuosius simbolius.",
} satisfies Translation<typeof en>;
