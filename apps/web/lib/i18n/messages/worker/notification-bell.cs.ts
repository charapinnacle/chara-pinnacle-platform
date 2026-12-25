import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-bell";

export default {
  label: "Oznámení",
  labelUnread: (unread: number) => `Oznámení, nepřečtená: ${formatCount(unread, "cs")}`,
} satisfies Translation<typeof en>;
