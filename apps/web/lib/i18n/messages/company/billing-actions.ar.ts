import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-actions";

export default {
  reasons: {
    organization_suspended: "هذه المؤسسة معلّقة، لذا لا يمكنها بدء اشتراك.",
    unknown_plan: "لا يمكن شراء هذه الباقة عبر الإنترنت.",
    plan_not_sold: "لا يمكن شراء هذه الباقة عبر الإنترنت.",
    plan_not_for_org_type: "هذه الباقة مخصصة لنوع آخر من الشركات. اختر إحدى الباقات في صفحة الفوترة.",
    terms_not_published: "شروط الاشتراك والفوترة غير متاحة بعد. حاول مرة أخرى لاحقًا.",
    terms_version_mismatch: "تغيّرت شروط الاشتراك والفوترة. أعد تحميل هذه الصفحة لقراءة النسخة الحالية.",
    trial_changed: "تغيّرت الفترة التجريبية المجانية التي تنطبق على شركتك. اقرأ الشروط المحدّثة أعلاه، ووافق عليها مجددًا، ثم تابع.",
    already_subscribed: "لدى مؤسستك اشتراك بالفعل. استخدم «إدارة الفوترة» لتغييره.",
    no_customer: "لا يوجد حساب فوترة لإدارته بعد.",
    portal_not_configured: "إدارة الفوترة عبر الإنترنت غير متاحة لنوع شركتك بعد. تواصل معنا لتغيير باقتك أو إلغائها.",
  },
  chooseBillingCountry: "اختر دولة الفوترة.",
  checkVatId: "تحقق من رقم ضريبة القيمة المضافة.",
  checkRegistrationNumber: "تحقق من رقم السجل التجاري.",
  identifierRequired: "أدخل رقم ضريبة القيمة المضافة أو رقم السجل التجاري.",
  identifierLocked: "لا يمكن تغيير المعرّف بعد بدء دفعة للشركة.",
  identifierSuspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير معرّفها.",
  checkIdentifier: "تحقق من المعرّف.",
  identifierNotSaved: "تعذّر حفظ المعرّف. حاول مرة أخرى.",
  billingFailure: "تعذّر بدء عملية الدفع. لم يُخصم أي مبلغ. حاول مرة أخرى.",
  paymentsUnavailable: "الدفع عبر الإنترنت غير متاح بعد.",
} satisfies Translation<typeof en>;
