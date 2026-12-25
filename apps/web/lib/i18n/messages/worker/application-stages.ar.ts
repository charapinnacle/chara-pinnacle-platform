import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-stages";

export default {
  status: {
    applied: "تم التقديم",
    viewed: "تمت المشاهدة",
    shortlisted: "في القائمة المختصرة",
    interview: "مقابلة",
    offer: "عرض عمل",
    hired: "تم التوظيف",
    rejected: "لم يتم الاختيار",
    withdrawn: "تم السحب",
  },
  formerCandidate: "مرشح سابق",
  filter: { label: "التصفية حسب المرحلة", all: "كل المراحل", apply: "تطبيق التصفية" },
} satisfies Translation<typeof en>;
