import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-forms";

export default {
  oneTrialRule: "تُمنح فترة تجريبية مجانية واحدة لكل كيان قانوني.",
  loadError: "تعذّر تحميل بيانات الفوترة",
  manageBilling: "إدارة الفوترة",
  couldNotOpenBilling: "تعذّر فتح الفوترة",
  openingBilling: "جارٍ فتح الفوترة...",
  checkout: {
    couldNotStart: "تعذّر بدء عملية الدفع",
    billingCountry: "دولة الفوترة",
    chooseCountry: "اختر دولة",
    vatId: "رقم ضريبة القيمة المضافة",
    vatIdHint: "مثل DE123456789. أدخله، أو رقم السجل التجاري، أو كليهما.",
    registrationNumber: "رقم السجل التجاري",
    continuing: "جارٍ الانتقال إلى الدفع...",
    continue: "المتابعة إلى الدفع",
  },
  legalEntity: {
    couldNotSave: "تعذّر حفظ المعرّف",
    saved: "تم حفظ المعرّف",
    identifier: "رقم السجل التجاري أو رقم ضريبة القيمة المضافة",
    kind: "نوع المعرّف",
    chooseKind: "اختر النوع",
    saving: "جارٍ الحفظ...",
    save: "حفظ المعرّف",
  },
  errors: {
    missingIdentifier: "أدخل رقم ضريبة القيمة المضافة أو رقم السجل التجاري.",
    badVatId: "أدخل حرفين يليهما من 6 إلى 12 حرفًا أو رقمًا؛ تُتجاهل المسافات والنقاط والشرطات والشرطات المائلة.",
    badRegistrationNumber: "أدخل من 4 إلى 32 حرفًا أو رقمًا؛ تُتجاهل المسافات والنقاط والشرطات والشرطات المائلة.",
    chooseBillingCountry: "اختر دولة الفوترة.",
    acceptTerms: "وافق على شروط الاشتراك والفوترة للمتابعة.",
    chooseIdentifierKind: "اختر نوع المعرّف.",
  },
} satisfies Translation<typeof en>;
