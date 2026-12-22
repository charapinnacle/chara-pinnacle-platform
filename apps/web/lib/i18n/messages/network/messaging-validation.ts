import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";

// The rules of a message's text, checked by the composer and again by the server action.
export const en = {
  required: "Write a message.",
  tooLong: (max: number) => `A message has at most ${formatCount(max, "en")} characters.`,
  noControlCharacters: "Remove the special characters.",
};

export const messagingValidationMessages = await defineMessages(en, {
  lt: () => import("./messaging-validation.lt"),
  ar: () => import("./messaging-validation.ar"),
  pl: () => import("./messaging-validation.pl"),
  cs: () => import("./messaging-validation.cs"),
  de: () => import("./messaging-validation.de"),
});
