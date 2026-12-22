import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The rules of a message's text, checked by the composer and again by the server action.
export const messagingValidationMessages = defineMessages({
  en: {
    required: "Write a message.",
    tooLong: (max: number) => `A message has at most ${formatCount(max, "en")} characters.`,
    noControlCharacters: "Remove the special characters.",
  },
  lt: {
    required: "Parašykite žinutę.",
    tooLong: (max: number) =>
      `Žinutėje gali būti daugiausia ${formatCount(max, "lt")} ${plural("lt", max, { one: "simbolis", few: "simboliai", many: "simbolio", other: "simbolių" })}.`,
    noControlCharacters: "Pašalinkite specialiuosius simbolius.",
  },
  ar: {
    required: "اكتب رسالة.",
    tooLong: (max: number) => `لا يمكن أن يتجاوز طول الرسالة ${formatCount(max, "ar")} من الأحرف.`,
    noControlCharacters: "احذف الأحرف الخاصة.",
  },
  pl: {
    required: "Napisz wiadomość.",
    tooLong: (max: number) =>
      `Wiadomość może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
    noControlCharacters: "Usuń znaki specjalne.",
  },
  cs: {
    required: "Napište zprávu.",
    tooLong: (max: number) =>
      `Zpráva může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
    noControlCharacters: "Odstraňte speciální znaky.",
  },
  de: {
    required: "Schreiben Sie eine Nachricht.",
    tooLong: (max: number) => `Eine Nachricht darf höchstens ${formatCount(max, "de")} Zeichen lang sein.`,
    noControlCharacters: "Entfernen Sie die Sonderzeichen.",
  },
});
