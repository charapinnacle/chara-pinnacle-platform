import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/notification-bell.lt";
import ar from "#translations/worker/notification-bell.ar";
import pl from "#translations/worker/notification-bell.pl";
import cs from "#translations/worker/notification-bell.cs";
import de from "#translations/worker/notification-bell.de";

// The accessible name of the header bell, which every signed-in page loads: nothing else belongs here.
export const en = {
  label: "Notifications",
  labelUnread: (unread: number) => `Notifications, ${unread} unread`,
};

export const notificationBellMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./notification-bell.lt"),
  ar: () => import("./notification-bell.ar"),
  pl: () => import("./notification-bell.pl"),
  cs: () => import("./notification-bell.cs"),
  de: () => import("./notification-bell.de"),
});
