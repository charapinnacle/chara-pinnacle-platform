import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-vacancy";

export default {
  occupation: "المهنة",
  industry: "القطاع",
  location: "الموقع",
  employmentType: "نوع التوظيف",
  experience: "الخبرة",
  salary: "الراتب",
  notStated: "غير محدد",
  accommodation: "السكن",
  visaSupport: "دعم التأشيرة",
  recruitment: "تفضيل التوظيف",
  published: "تاريخ النشر",
  yes: "نعم",
  no: "لا",
  description: "الوصف",
  basedIn: (country: string) => `مقرها في ${country}`,
  industryOf: (industry: string) => `القطاع: ${industry}`,
  previewNote: "يعمل «قدّم الآن» و«حفظ الوظيفة» بعد نشر الوظيفة.",
  appliedOn: (date: string, stage: string) => `قدّمت في ${date}، المرحلة: ${stage}`,
  viewApplication: "عرض طلبك",
  withdrew: "سحبت طلبك",
  applyAgain: "التقديم مرة أخرى",
  onlyCandidates: "يمكن للمرشحين فقط التقديم على الوظائف أو حفظها.",
  visitorNote: "سجّل الدخول كمرشح للتقديم أو الحفظ، ثم تعود إلى هذه الوظيفة.",
} satisfies Translation<typeof en>;
