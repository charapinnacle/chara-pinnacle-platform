import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-bell";

export default {
  label: "Pranešimai",
  labelUnread: (unread: number) => `Pranešimai, neperskaitytų: ${formatCount(unread, "lt")}`,
} satisfies Translation<typeof en>;
