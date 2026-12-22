import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-buttons";

export default {
  notRemoved: "لم تتم إزالة العامل",
  notSaved: "لم يُحفظ العامل",
  removeFromSaved: "إزالة من المحفوظات",
  saveForRequirement: "حفظ لطلب الاحتياج هذا",
  save: "حفظ",
  removed: "أُزيل العامل من المحفوظات",
  saved: "حُفظ العامل",
  documentNotOpened: "لم يُفتح المستند",
  downloadStarting: "بدأ التنزيل",
  download: "تنزيل",
} satisfies Translation<typeof en>;
