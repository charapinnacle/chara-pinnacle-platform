import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-submission";

export default {
  candidateEmailRequired: "أدخل البريد الإلكتروني للمرشح.",
  candidateEmailInvalid: "أدخل بريدًا إلكترونيًا صالحًا، مثل name@example.com.",
  candidateEmailTooLong: "يجب ألا يزيد البريد الإلكتروني على 254 حرفًا.",
  noteTooLong: (max: number) => `يجب ألا تزيد الملاحظة على ${formatCount(max, "ar")} حرف.`,
  shareConsentRequired: "أكّد موافقتك على مشاركة ملفك والمستندات المختارة.",
  documentsAtMost: (max: number) =>
    `اختر ${plural("ar", max, { zero: `${formatCount(max, "ar")} مستند`, one: "مستندًا واحدًا", two: "مستندين", few: `${formatCount(max, "ar")} مستندات`, many: `${formatCount(max, "ar")} مستندًا`, other: `${formatCount(max, "ar")} مستند` })} كحد أقصى`,
} satisfies Translation<typeof en>;
