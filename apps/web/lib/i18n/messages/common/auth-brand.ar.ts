import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./auth-brand";

export default {
  tagline: "شبكة القوى العاملة العالمية.",
  points: [
    "يحتفظ العمال بملف CHARA Passport واحد ويقدّمون في خطوات قليلة.",
    "ينشر أصحاب العمل الوظائف ويراجعون المتقدمين في مسار واحد.",
    "تبقى مستنداتك خاصة حتى تختار مشاركتها.",
  ],
  footnote: "العمال لا يدفعون أبدًا. في كل مرة يفتح فيها صاحب عمل أحد مستنداتك، يمكنك رؤية ذلك.",
} satisfies Translation<typeof en>;
