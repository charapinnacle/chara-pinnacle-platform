import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-forms";

export default {
  cancel: "إلغاء",
  messageOptional: "رسالة (اختيارية)",
  invite: {
    button: "دعوة إلى وظيفة",
    buttonLabel: (worker: string) => `دعوة إلى وظيفة: ${worker}`,
    title: "دعوة للتقديم على وظيفة",
    failure: "لم تُرسل الدعوة",
    sentTitle: "تم إرسال الدعوة",
    sentDescription: "يمكن للعامل التقديم من المحادثة.",
    intro: "يرى العامل الوظيفة مع زر للتقديم. يتم التقديم كما في أي وظيفة: يختار العامل ما يشاركه.",
    vacancy: "الوظيفة",
    vacancyPlaceholder: "اختر وظيفة مفتوحة",
    submit: "إرسال الدعوة",
  },
  inquiry: {
    button: "إرسال استفسار",
    to: (partner: string) => ` إلى ${partner}`,
    title: (partner: string) => `إرسال استفسار إلى ${partner}`,
    failure: "لم يُرسل الاستفسار",
    sentTitle: "تم إرسال الاستفسار",
    sentDescription: (partner: string) => `يمكن لـ${partner} الرد في المحادثة.`,
    openConversation: (partner: string) => `فتح المحادثة مع ${partner}`,
    intro: (partner: string, sender: string) =>
      `ترى ${partner} اسم ${sender} واستفسارك، وترد في محادثة. يُحتسب الاستفسار رسالة واحدة من باقتك.`,
    yourInquiry: "استفسارك",
    submit: "إرسال الاستفسار",
  },
  workforce: {
    button: "طلب قوى عاملة",
    from: (partner: string) => ` من ${partner}`,
    title: (partner: string) => `طلب قوى عاملة من ${partner}`,
    failure: "لم يُرسل طلب القوى العاملة",
    sentTitle: "تم إرسال طلب القوى العاملة",
    sentDescription: "تم إنشاء مسودة طلب احتياج. أكملها وانشرها حتى يتمكن الشريك من تقديم عرض.",
    intro: (partner: string) =>
      `تُدعى ${partner} إلى مسودة طلب احتياج خاصة بهذه التفاصيل وترى اسم مؤسستك. ويمكنها الرد في المحادثة، وتقدّم عرضها بعد أن تنشر طلب الاحتياج.`,
    occupation: "المهنة",
    occupationPlaceholder: "اختر مهنة",
    noOccupation: "لا توجد مهنة مطابقة",
    quantity: "عدد العمال",
    destination: "دولة العمل",
    destinationPlaceholder: "اختر دولة",
    noCountry: "لا توجد دولة مطابقة",
    city: "المدينة أو المنطقة",
    cityPlaceholder: "اكتب مدينة أو منطقة",
    noSuggestion: "لا توجد اقتراحات",
    startDate: "تاريخ البدء",
    submit: "إرسال الطلب",
  },
} satisfies Translation<typeof en>;
