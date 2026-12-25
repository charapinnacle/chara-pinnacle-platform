import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-profile";

export default {
  title: "ملف الشركة",
  descriptionPartner: "يرى أصحاب العمل الاسم المعروض والموقع الإلكتروني والوصف في ملفك. لا يظهر الاسم القانوني.",
  descriptionEmployer: "يرى المرشحون الاسم المعروض والبلد والقطاع والموقع الإلكتروني في وظائفك الشاغرة. لا يظهر الاسم القانوني.",
  identifierFallback: "المعرّف",
  noIdentifier: "لم يُسجَّل بعد رقم السجل التجاري أو الرقم الضريبي.",
  sections: {
    logo: "شعار الشركة",
    details: "بيانات الشركة",
    companyPage: "صفحة الشركة",
    identifier: "معرّف الشركة",
  },
  listedNotice: (name: string) =>
    `تغيير الاسم القانوني أو معرّف الشركة يعيد ${name} إلى المراجعة، وتبقى مُدرجة حتى يتخذ فريقنا قراره. أما الاسم المعروض والموقع الإلكتروني والوصف فتتغير فورًا.`,
  profileSections: "أقسام الملف",
  onThisPage: "في هذه الصفحة",
  onlyNumber: "يظهر العدد فقط: لا أحد يرى من يتابع شركتك.",
  identifierLocked: "لا يمكن تغييره بعد بدء عملية دفع للشركة.",
  youCorrectHere: "يمكنك تصحيحه هنا.",
  ownerCorrectsHere: "يصححه المالك في هذه الصفحة.",
  youRecordOnBilling: "يمكنك تسجيله أو تصحيحه في صفحة الفوترة.",
  ownerRecordsOnBilling: "يسجله المالك أو يصححه في صفحة الفوترة.",
  goToBilling: "الانتقال إلى الفوترة",
} satisfies Translation<typeof en>;
