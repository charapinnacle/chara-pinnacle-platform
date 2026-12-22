import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-bell";

export default {
  label: "الإشعارات",
  labelUnread: (unread: number) => `الإشعارات، غير المقروءة: ${formatCount(unread, "ar")}`,
} satisfies Translation<typeof en>;
