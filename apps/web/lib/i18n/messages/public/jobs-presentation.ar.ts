import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-presentation";

export default {
  status: { draft: "مسودة", open: "مفتوحة", paused: "متوقفة مؤقتًا", closed: "مغلقة", filled: "مشغولة" },
  moderation: { visible: "ظاهرة", hidden: "مخفية", org_suspended: "مخفية بسبب التعليق" },
  hiddenByModeration: "مخفية بقرار من الإشراف",
  hiddenNotPublic: "مخفية - غير علنية",
  notPublic: (status: string) => `${status} - غير علنية`,
  created: (date: string) => `أُنشئت في ${date}`,
  statusChanged: (date: string) => `تغيّرت الحالة في ${date}`,
  salaryRange: (from: string, to: string) => `${from} إلى ${to}`,
  salaryWithPeriod: (amount: string, period: string) => `${amount}، ${period}`,
  salaryFrom: (amount: string, period: string) => `من ${amount}، ${period}`,
  salaryUpTo: (amount: string, period: string) => `حتى ${amount}، ${period}`,
  noExperienceRequired: "لا تُشترط خبرة",
  atLeastExperience: (years: number) =>
    `خبرة لا تقل عن ${plural("ar", years, { one: "سنة واحدة", two: "سنتين", few: `${years} سنوات`, many: `${years} سنة`, other: `${years} سنة` })}`,
} satisfies Translation<typeof en>;
