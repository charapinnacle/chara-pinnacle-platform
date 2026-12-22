import { defineMessages } from "@/lib/i18n/messages";

// The accessible name of the header bell, which every signed-in page loads: nothing else belongs here.
export const en = {
  label: "Notifications",
  labelUnread: (unread: number) => `Notifications, ${unread} unread`,
};

export const notificationBellMessages = await defineMessages(en, {
  lt: () => import("./notification-bell.lt"),
  ar: () => import("./notification-bell.ar"),
  pl: () => import("./notification-bell.pl"),
  cs: () => import("./notification-bell.cs"),
  de: () => import("./notification-bell.de"),
});
