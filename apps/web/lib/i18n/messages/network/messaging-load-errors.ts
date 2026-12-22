import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/messaging-load-errors.lt";
import ar from "#translations/network/messaging-load-errors.ar";
import pl from "#translations/network/messaging-load-errors.pl";
import cs from "#translations/network/messaging-load-errors.cs";
import de from "#translations/network/messaging-load-errors.de";

// The titles of the messaging pages that could not be read.
export const en = { conversations: "Your conversations could not be loaded", conversation: "This conversation could not be loaded" };

export const messagingLoadErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./messaging-load-errors.lt"),
  ar: () => import("./messaging-load-errors.ar"),
  pl: () => import("./messaging-load-errors.pl"),
  cs: () => import("./messaging-load-errors.cs"),
  de: () => import("./messaging-load-errors.de"),
});
