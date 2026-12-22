import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-bell";

export default {
  label: "Benachrichtigungen",
  labelUnread: (unread: number) => `Benachrichtigungen, ${formatCount(unread, "de")} ungelesen`,
} satisfies Translation<typeof en>;
