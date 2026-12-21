import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";

// The accessible name of the header bell, which every signed-in page loads: nothing else belongs here.
export const notificationBellMessages = defineMessages({
  en: {
    label: "Notifications",
    labelUnread: (unread: number) => `Notifications, ${unread} unread`,
  },
  lt: {
    label: "Pranešimai",
    labelUnread: (unread: number) => `Pranešimai, neperskaitytų: ${formatCount(unread, "lt")}`,
  },
  ar: {
    label: "الإشعارات",
    labelUnread: (unread: number) => `الإشعارات، غير المقروءة: ${formatCount(unread, "ar")}`,
  },
  pl: {
    label: "Powiadomienia",
    labelUnread: (unread: number) => `Powiadomienia, nieprzeczytane: ${formatCount(unread, "pl")}`,
  },
  cs: {
    label: "Oznámení",
    labelUnread: (unread: number) => `Oznámení, nepřečtená: ${formatCount(unread, "cs")}`,
  },
  de: {
    label: "Benachrichtigungen",
    labelUnread: (unread: number) => `Benachrichtigungen, ${formatCount(unread, "de")} ungelesen`,
  },
});
