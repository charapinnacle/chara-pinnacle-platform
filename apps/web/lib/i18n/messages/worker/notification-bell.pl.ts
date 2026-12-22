import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-bell";

export default {
  label: "Powiadomienia",
  labelUnread: (unread: number) => `Powiadomienia, nieprzeczytane: ${formatCount(unread, "pl")}`,
} satisfies Translation<typeof en>;
