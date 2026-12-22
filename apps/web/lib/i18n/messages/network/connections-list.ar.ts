import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-list";

export default {
  visitorFollow: "متابعة",
  visitorLogInToFollow: "سجّل الدخول للمتابعة",
  toggle: {
    save: {
      on: "محفوظ",
      off: "حفظ الشريك",
      failure: "لم تتغير قائمة شركائك المحفوظين",
      added: (name: string) => `تم حفظ ${name}`,
      removed: (name: string) => `تمت إزالة ${name} من شركائك المحفوظين`,
    },
    follow: {
      on: "تتابعها",
      off: "متابعة",
      failure: "لم تتغير قائمة الشركات التي تتابعها",
      added: (name: string) => `أنت تتابع ${name}`,
      removed: (name: string) => `لم تعد تتابع ${name}`,
    },
  },
  rows: {
    saved: {
      remove: "إزالة",
      at: "حُفظ في",
      failure: "لم تتم إزالة الشريك",
      removed: (name: string) => `تمت إزالة ${name} من شركائك المحفوظين`,
    },
    following: {
      remove: "إلغاء المتابعة",
      at: "تمت المتابعة في",
      failure: "لم يتم إلغاء متابعة الشركة",
      removed: (name: string) => `لم تعد تتابع ${name}`,
    },
  },
  nothingMore: "لا يوجد المزيد في هذه الصفحة",
  backToFirst: "العودة إلى الصفحة الأولى",
  nextPage: "الصفحة التالية",
} satisfies Translation<typeof en>;
