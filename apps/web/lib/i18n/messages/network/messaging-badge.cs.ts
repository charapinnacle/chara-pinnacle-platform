import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-badge";

export default { unread: (unread: number) => `Zprávy, nepřečtené: ${unread}` } satisfies Translation<typeof en>;
