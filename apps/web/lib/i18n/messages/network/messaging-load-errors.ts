import { defineMessages } from "@/lib/i18n/messages";

// The titles of the messaging pages that could not be read.
export const en = { conversations: "Your conversations could not be loaded", conversation: "This conversation could not be loaded" };

export const messagingLoadErrorMessages = await defineMessages(en, {
  lt: () => import("./messaging-load-errors.lt"),
  ar: () => import("./messaging-load-errors.ar"),
  pl: () => import("./messaging-load-errors.pl"),
  cs: () => import("./messaging-load-errors.cs"),
  de: () => import("./messaging-load-errors.de"),
});
