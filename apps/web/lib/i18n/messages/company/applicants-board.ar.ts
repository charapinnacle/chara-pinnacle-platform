import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-board";

export default {
  loadError: "تعذّر تحميل المتقدمين",
  newBadge: "جديد",
  select: (name: string) => `تحديد ${name}`,
  stageNotChanged: "لم تتغير المرحلة",
  stageChangedTo: (stage: string) => `تم تغيير المرحلة إلى «${stage}»`,
  movedTo: (name: string, stage: string) => `تم نقل ${name} إلى «${stage}»`,
  pipelineBoard: "لوحة مسار التوظيف",
  noApplicants: "لا يوجد متقدمون",
  showAllInList: (count: number) => `عرض الكل (${count}) في القائمة`,
  documents: (count: number) =>
    plural("ar", count, {
      zero: `${count} مستند`,
      one: "مستند واحد",
      two: "مستندان",
      few: `${count} مستندات`,
      many: `${count} مستندًا`,
      other: `${count} مستند`,
    }),
  move: "نقل",
  moveName: (name: string) => `نقل ${name}`,
  moveNameTo: (name: string) => `نقل ${name} إلى`,
  changeStage: "تغيير المرحلة",
  exportCsv: "تصدير CSV",
  exportFailed: "فشل التصدير",
  csvDownloaded: "تم تنزيل ملف CSV",
  documentNotOpened: "لم يُفتح المستند",
  downloadStarting: "يبدأ التنزيل الآن",
  open: "فتح",
} satisfies Translation<typeof en>;
