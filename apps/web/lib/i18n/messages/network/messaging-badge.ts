import { defineMessages } from "@/lib/i18n/messages";

// The accessible name of the header's messages link with unread messages; every signed-in page loads it, so it holds
// nothing else.
export const en = { unread: (unread: number) => `Messages, ${unread} unread` };

export const messagingBadgeMessages = await defineMessages(en, {
  lt: () => import("./messaging-badge.lt"),
  ar: () => import("./messaging-badge.ar"),
  pl: () => import("./messaging-badge.pl"),
  cs: () => import("./messaging-badge.cs"),
  de: () => import("./messaging-badge.de"),
});
