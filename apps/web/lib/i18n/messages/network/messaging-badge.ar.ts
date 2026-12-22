import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-badge";

export default { unread: (unread: number) => `الرسائل، ${unread} غير مقروءة` } satisfies Translation<typeof en>;
