import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./saved";

export default {
  title: "الوظائف المحفوظة",
  description: "قائمتك المختصرة، والأحدث أولًا. تُميَّز هنا الوظيفة التي لم تعد مفتوحة، وتُزال من القائمة بعد مدة من إغلاقها.",
  notRemoved: "لم تتم إزالة الوظيفة",
  removed: "أُزيلت الوظيفة من قائمة المحفوظات",
  open: "مفتوحة",
  noLongerOpen: "لم تعد مفتوحة",
  applied: "تم التقديم",
  unavailable: "لم تعد هذه الوظيفة متاحة",
  savedOn: (date: string) => `تاريخ الحفظ <time>${date}</time>`,
  viewApplication: (title: string) => `عرض طلبك<sr> لوظيفة ${title}</sr>`,
  quickApply: (title: string) => `تقديم سريع<sr> على ${title}</sr>`,
  unsave: (title: string) => `إلغاء الحفظ<sr> للوظيفة: ${title}</sr>`,
  noLongerAvailable: "لم تعد متاحة",
  noMoreOnPage: "لا توجد وظائف محفوظة أخرى في هذه الصفحة",
  backToFirstPage: "العودة إلى الصفحة الأولى",
  emptyTitle: "لا توجد وظائف محفوظة بعد",
  emptyDescription: "احفظ وظيفة لتبقى هنا.",
  findJobs: "ابحث عن وظيفة",
  nextPage: "الصفحة التالية",
} satisfies Translation<typeof en>;
