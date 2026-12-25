import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/messaging-validation.lt";
import ar from "#translations/network/messaging-validation.ar";
import pl from "#translations/network/messaging-validation.pl";
import cs from "#translations/network/messaging-validation.cs";
import de from "#translations/network/messaging-validation.de";

// The rules of a message's text, checked by the composer and again by the server action.
export const en = {
  required: "Write a message.",
  tooLong: (max: number) => `A message has at most ${formatCount(max, "en")} characters.`,
  noControlCharacters: "Remove the special characters.",
};

export const messagingValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./messaging-validation.lt"),
  ar: () => import("./messaging-validation.ar"),
  pl: () => import("./messaging-validation.pl"),
  cs: () => import("./messaging-validation.cs"),
  de: () => import("./messaging-validation.de"),
});
