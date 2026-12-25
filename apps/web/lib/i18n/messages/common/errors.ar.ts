import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./errors";

export default {
  fault: (reference: string) => `حدث خطأ من جهتنا ولم يتغيّر شيء. يُرجى المحاولة لاحقًا. المرجع: ${reference}.`,
  genericFailure: "تعذّر إتمام هذا الطلب. حاول مرة أخرى.",
  rateLimited: "محاولات كثيرة جدًا. حاول مرة أخرى بعد بضع دقائق.",
  tryAgainIn: (minutes: number) =>
    `بعد ${plural("ar", minutes, { zero: `${minutes} دقيقة`, one: "دقيقة واحدة", two: "دقيقتين", few: `${minutes} دقائق`, many: `${minutes} دقيقة`, other: `${minutes} دقيقة` })}`,
  rateLimitedFor: (minutes: number) =>
    `محاولات كثيرة جدًا. حاول مرة أخرى بعد ${plural("ar", minutes, { zero: `${minutes} دقيقة`, one: "دقيقة واحدة", two: "دقيقتين", few: `${minutes} دقائق`, many: `${minutes} دقيقة`, other: `${minutes} دقيقة` })}.`,
  suspended: "هذا الحساب معلّق. راجع البريد الإلكتروني الذي أرسلناه إليك لمعرفة الأسباب.",
  enterEmail: "أدخل بريدك الإلكتروني.",
  invalidEmail: "أدخل بريدًا إلكترونيًا صالحًا.",
  emailTooLong: "يجب ألا يزيد البريد الإلكتروني على 254 حرفًا.",
} satisfies Translation<typeof en>;
