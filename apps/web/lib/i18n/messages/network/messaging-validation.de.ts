import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-validation";

export default {
  required: "Schreiben Sie eine Nachricht.",
  tooLong: (max: number) => `Eine Nachricht darf höchstens ${formatCount(max, "de")} Zeichen lang sein.`,
  noControlCharacters: "Entfernen Sie die Sonderzeichen.",
} satisfies Translation<typeof en>;
