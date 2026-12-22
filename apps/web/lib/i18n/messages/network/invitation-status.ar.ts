import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-status";

export default {
  employer: {
    invited: "تمت الدعوة",
    viewed: "تمت الدعوة (تمت المشاهدة)",
    accepted: "مقبولة",
    declined: "مرفوضة",
    responded: "تم تقديم عرض",
    withdrawn: "مسحوبة",
    expired: "منتهية",
  },
  partner: {
    invited: "جديدة",
    viewed: "لم يتم الرد",
    accepted: "مقبولة",
    declined: "مرفوضة",
    responded: "تم تقديم عرض",
    withdrawn: "سحبها صاحب العمل",
    expired: "منتهية",
  },
} satisfies Translation<typeof en>;
