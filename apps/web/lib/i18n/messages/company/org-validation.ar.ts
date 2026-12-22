import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-validation";

export default {
  identifierKinds: {
    registration_number: "رقم السجل التجاري",
    vat_number: "رقم ضريبة القيمة المضافة",
    other: "معرّف آخر للكيان القانوني",
  },
  enterLegalName: "أدخل الاسم القانوني لشركتك.",
  legalNameTooShort: "يجب أن يتكون الاسم القانوني من حرفين على الأقل.",
  legalNameTooLong: "يجب ألا يزيد الاسم القانوني على 200 حرف.",
  displayNameTooLong: "يجب ألا يزيد الاسم المعروض على 200 حرف.",
  chooseCountry: "اختر دولة شركتك.",
  chooseIndustry: "اختر قطاع شركتك.",
  industryTooLong: "يجب ألا يزيد القطاع على 80 حرفًا.",
  industryControl: "لا يمكن أن يحتوي القطاع على أحرف تحكم.",
  websiteInvalid: "أدخل عنوان موقع يبدأ بـ http:// أو https://.",
  chooseIdentifierKind: "اختر نوع المعرّف.",
  identifierTooLong: "يجب ألا يزيد المعرّف على 64 حرفًا.",
  identifierFormat: "أدخل من 4 إلى 32 حرفًا أو رقمًا؛ تُتجاهل المسافات والنقاط والشرطات والخطوط المائلة.",
  describeIndustry: "صف قطاعك ببضع كلمات.",
  descriptionTooLong: (max: number) => `يمكن أن يحتوي الوصف على ${max} حرف كحد أقصى.`,
  descriptionControl: "احذف أحرف التحكم من الوصف.",
  descriptionTooShort: (min: number) => `صف شركتك في ${min} حرفًا على الأقل.`,
  enterIdentifier: "أدخل رقم السجل التجاري أو رقم ضريبة القيمة المضافة أو معرّفًا آخر لشركتك.",
  cityTooLong: "يجب ألا يزيد اسم المدينة على 100 حرف.",
  cityControl: "لا يمكن أن يحتوي اسم المدينة على أحرف تحكم.",
} satisfies Translation<typeof en>;
