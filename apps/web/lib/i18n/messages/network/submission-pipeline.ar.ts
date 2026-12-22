import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-pipeline";

export default {
  select: (name: string) => `تحديد ${name}`,
  board: "اللوحة",
  column: (stage: string, count: number) => `${stage}، ${count}`,
  noCandidates: "لا يوجد مرشحون",
  submittedCandidates: "المرشحون المُرشَّحون",
  bulk: {
    notChanged: "لم تتغيّر المرحلة",
    decline: (stage: string) => `رفض («${stage}»)`,
    moveTo: (stage: string) => `نقل إلى «${stage}»`,
    label: "إجراءات جماعية",
    selected: (count: number) => `تم تحديد ${count}`,
    action: "الإجراء",
    selectFirst: "حدّد المرشحين أولًا",
    selectionRange: (max: number) => `حدّد ما بين 1 و${max} مرشح`,
    chooseAction: "اختر إجراءً",
    reasonLabel: "السبب (مرئي للمرشح)",
    chooseReason: "اختر سببًا",
    otherReasonLabel: "سبب آخر (مرئي للمرشح)",
    noteLabel: "ملاحظة (مرئية للمرشح)",
    reasonHelp: (min: number, counter: string) =>
      `${min} ${plural("ar", min, { one: "حرف", two: "حرفان", few: "أحرف", many: "حرفًا", other: "حرف" })} على الأقل. يرى المرشحون هذا النص، ولا يراه الشركاء. ${counter}.`,
    noteHelp: (counter: string) => `اختياري. يرى المرشحون هذا النص، ولا يراه الشركاء. ${counter}.`,
    review: "مراجعة",
    result: (moved: number, skipped: number) => `تم نقل ${moved}، وتخطي ${skipped}`,
    dismiss: "إغلاق",
    reviewTitle: "مراجعة الإجراء الجماعي",
    candidates: (count: number) =>
      plural("ar", count, {
        zero: `${count} مرشح`,
        one: "مرشح واحد",
        two: "مرشحان",
        few: `${count} مرشحين`,
        many: `${count} مرشحًا`,
        other: `${count} مرشح`,
      }),
    selectedCandidates: "المرشحون المحددون",
    newStage: "المرحلة الجديدة",
    visibleToCandidate: "مرئي للمرشح",
    noNote: "لا توجد ملاحظة",
    skipped:
      "يتم تخطي المرشحين الذين انسحبوا والمرشحين الذين لا يمكن نقلهم إلى هذه المرحلة من مرحلتهم الحالية. يُبلَّغ كل مرشح يتم نقله عبر البريد الإلكتروني؛ ويرى الشريك المرحلة الجديدة لكنه لا يرى الملاحظة أبدًا.",
    cancel: "إلغاء",
    confirm: "تأكيد",
  },
} satisfies Translation<typeof en>;
