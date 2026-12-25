import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-lifecycle";

export default {
  publish: { label: "نشر", done: "تم نشر الوظيفة" },
  reopen: { label: "إعادة فتح", done: "أصبحت الوظيفة مفتوحة مجددًا" },
  pause: { label: "إيقاف مؤقت", done: "تم إيقاف الوظيفة مؤقتًا" },
  close: {
    label: "إغلاق",
    done: "تم إغلاق الوظيفة",
    confirm: {
      title: "إغلاق هذه الوظيفة؟",
      body: "تُزال فورًا من الصفحات العامة ولا تستقبل طلبات توظيف جديدة. يمكنك إعادة فتحها لاحقًا.",
      button: "إغلاق الوظيفة",
    },
  },
  fill: {
    label: "تحديدها كمشغولة",
    done: "تم تحديد الوظيفة كمشغولة",
    confirm: {
      title: "تحديد هذه الوظيفة كمشغولة؟",
      body: "هذا الإجراء نهائي. لا يمكن تغيير الوظيفة المشغولة بعد ذلك، وتُزال فورًا من الصفحات العامة.",
      button: "تحديدها كمشغولة",
    },
  },
  staleOpen: (days: number) =>
    `مفتوحة منذ أكثر من ${plural("ar", days, { one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })}`,
  inProgress: (count: number) =>
    plural("ar", count, {
      one: "طلب توظيف واحد لا يزال قيد المعالجة",
      two: "طلبا توظيف لا يزالان قيد المعالجة",
      few: `${count} طلبات توظيف لا تزال قيد المعالجة`,
      many: `${count} طلب توظيف لا يزال قيد المعالجة`,
      other: `${count} طلب توظيف لا يزال قيد المعالجة`,
    }),
  cityBeforePublishing: "أدخل المدينة قبل النشر.",
  cityOfVacancy: "أدخل مدينة الوظيفة.",
} satisfies Translation<typeof en>;
