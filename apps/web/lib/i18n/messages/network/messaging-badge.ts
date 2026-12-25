import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/messaging-badge.lt";
import ar from "#translations/network/messaging-badge.ar";
import pl from "#translations/network/messaging-badge.pl";
import cs from "#translations/network/messaging-badge.cs";
import de from "#translations/network/messaging-badge.de";

// The accessible name of the header's messages link with unread messages; every signed-in page loads it, so it holds
// nothing else.
export const en = { unread: (unread: number) => `Messages, ${unread} unread` };

export const messagingBadgeMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./messaging-badge.lt"),
  ar: () => import("./messaging-badge.ar"),
  pl: () => import("./messaging-badge.pl"),
  cs: () => import("./messaging-badge.cs"),
  de: () => import("./messaging-badge.de"),
});
