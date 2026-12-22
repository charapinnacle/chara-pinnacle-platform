import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-errors";

export default {
  invitationsNotLoaded: "تعذّر تحميل الدعوات",
  invitationNotLoaded: "تعذّر تحميل الدعوة",
  responseFormNotLoaded: "تعذّر تحميل نموذج العرض",
} satisfies Translation<typeof en>;
