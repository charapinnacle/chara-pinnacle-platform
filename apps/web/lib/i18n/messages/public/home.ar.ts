import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./home";

const B = BRAND_NAME;

export default {
  heading: "شبكة القوى العاملة العالمية",
  lead: "تواصل مع الأشخاص والشركات القادرين على بناء قوتك العاملة.",
  passport: {
    eyebrow: "CHARA Passport",
    title: "ملف مهني واحد. فرص متعددة.",
    factsLabel: "ما يمنحك إياه CHARA Passport",
    facts: [
      { title: "ملف واحد لكل الطلبات", text: "صِف عملك مرة واحدة، ثم قدّم على أي وظيفة شاغرة دون إعادة كتابته." },
      { title: "أنت تقرر من يرى مستنداتك", text: "المستندات خاصة افتراضيًا، ولا تُشارك إلا مع صاحب العمل الذي ترسل إليه طلبك." },
      { title: "ترى من فتحها", text: "يُظهر سجل الوصول الخاص بك أي مؤسسة فتحت أي مستند ومتى." },
      { title: "العمال لا يدفعون أبدًا", text: "إنشاء الملف والبحث والتقديم مجانية." },
    ],
  },
  statistics: {
    heading: "شبكة القوى العاملة العالمية",
    workers: "العمال",
    employers: "أصحاب العمل",
    activeJobs: "الوظائف النشطة",
    countries: "البلدان",
  },
  closing: {
    title: "قوتك العاملة. شبكتك. منصة واحدة.",
    join: `انضم إلى ${B}`,
    startHiring: "ابدأ التوظيف",
  },
} satisfies Translation<typeof en>;
