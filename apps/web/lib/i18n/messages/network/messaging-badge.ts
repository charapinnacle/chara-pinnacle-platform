import { defineMessages } from "@/lib/i18n/messages";

// The accessible name of the header's messages link with unread messages; every signed-in page loads it, so it holds
// nothing else.
export const messagingBadgeMessages = defineMessages({
  en: { unread: (unread: number) => `Messages, ${unread} unread` },
  lt: { unread: (unread: number) => `Žinutės, neperskaitytų: ${unread}` },
  ar: { unread: (unread: number) => `الرسائل، ${unread} غير مقروءة` },
  pl: { unread: (unread: number) => `Wiadomości, nieprzeczytane: ${unread}` },
  cs: { unread: (unread: number) => `Zprávy, nepřečtené: ${unread}` },
  de: { unread: (unread: number) => `Nachrichten, ${unread} ungelesen` },
});
