import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/notifications.lt";
import ar from "#translations/worker/notifications.ar";
import pl from "#translations/worker/notifications.pl";
import cs from "#translations/worker/notifications.cs";
import de from "#translations/worker/notifications.de";

// The notifications page and its list: the heading, the undeliverable email notice, the empty states and the read controls.
export const en = {
  title: "Notifications",
  description: "Updates about your account and your work on the platform, newest first.",
  settingsLink: "Notification settings",
  undeliverableTitle: "We could not deliver email to your address",
  undeliverableBody: "Check that your email address is correct. Until it changes, notifications are shown here only.",
  loadError: "Your notifications could not be loaded",
  notMarked: "The notifications were not marked as read",
  markedRead: "Marked as read",
  allMarkedRead: "All notifications marked as read",
  noMoreOnPage: "No more notifications on this page",
  backToFirst: "Back to the first page",
  empty: "No notifications yet",
  emptyDescription: "Updates about your account and your work on the platform appear here.",
  unreadOnPage: (count: number) => `${count} unread on this page`,
  allRead: "Everything on this page is read",
  markAllRead: "Mark all as read",
  older: "Older notifications",
  unread: "Unread: ",
  markRead: "Mark as read",
};

export const notificationsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./notifications.lt"),
  ar: () => import("./notifications.ar"),
  pl: () => import("./notifications.pl"),
  cs: () => import("./notifications.cs"),
  de: () => import("./notifications.de"),
});
