import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./audit";

export default {
  title: "سجل التدقيق",
  intro: "كل إجراء إداري، الأحدث أولًا. الأوقات بتوقيت UTC.",
  fields: {
    actor: "المنفّذ (معرّف المستخدم)",
    action: "الإجراء",
    actionHint: "مثلًا user.suspend",
    entityType: "نوع الكيان",
    entityTypeHint: "مثلًا profile",
    entityId: "معرّف الكيان",
    from: "من (UTC)",
    to: "إلى (UTC)",
  },
  empty: "لا توجد إدخالات تدقيق مطابقة",
  loadFailed: "تعذّر تحميل سجل التدقيق",
  caption: "سجل التدقيق، الأحدث أولًا",
  columns: ["الوقت", "المنفّذ", "الإجراء", "الكيان", "السبب", "الطلب"],
  system: "النظام",
  backgroundJob: (jobId: string) => `المهمة ${jobId}`,
} satisfies Translation<typeof en>;
