import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-common";

export default {
  chooseCountry: "اختر بلدًا",
  saving: "جارٍ الحفظ...",
  cancel: "إلغاء",
  edit: "تعديل",
  remove: "إزالة",
  removeQuestion: (name: string) => `هل تريد إزالة «${name}»؟`,
  removedFromPassport: "ستتم إزالته من CHARA Passport الخاص بك. يمكنك إضافته مرة أخرى لاحقًا.",
  couldNotRemove: "تعذّرت الإزالة",
  optional: "اختياري.",
} satisfies Translation<typeof en>;
