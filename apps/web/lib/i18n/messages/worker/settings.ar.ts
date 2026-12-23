import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings";

export default {
  description: "حسابك وطريقة تسجيل الدخول والرسائل التي تصلك وبياناتك.",
  name: "الاسم",
  notSetYet: "لم يُحدَّد بعد",
  nameDescription: "يظهر في قائمة حسابك ولفريقك.",
  emailAddress: "البريد الإلكتروني",
  languageDescription: "لغة الصفحات في هذا المتصفح.",
  none: "لا يوجد",
  security: "تسجيل الدخول والأمان",
  password: "كلمة المرور",
  passwordDescription: "نرسل إليك بريدًا إلكترونيًا يتضمن رابطًا لتعيين كلمة مرور جديدة.",
  changePassword: "تغيير كلمة المرور",
  twoStep: "التحقق بخطوتين",
  twoStepOn: (count: number, date: string) =>
    `مفعّل · ${plural("ar", count, {
      zero: `${count} جهاز`,
      one: "جهاز واحد",
      two: "جهازان",
      few: `${count} أجهزة`,
      many: `${count} جهازًا`,
      other: `${count} جهاز`,
    })}، أُضيف أولها في ${date}`,
  twoStepOff: "غير مفعّل. يحتاجه المالكون والمسؤولون والموظفون، ويمكن لأي شخص تفعيله.",
  manage: "إدارة",
  turnOn: "تفعيل",
  notifications: "الإشعارات",
  emails: "رسائل البريد الإلكتروني",
  emailsDescription: "اختر الإشعارات التي تصلك أيضًا عبر البريد الإلكتروني. تظهر جميع الإشعارات في التطبيق.",
  manageEmails: "إدارة رسائل البريد",
  yourData: "بياناتك",
  downloadMyData: "تنزيل بياناتي",
  downloadDescription: "نسخة من البيانات الشخصية التي نحتفظ بها عنك.",
  requestCopy: "طلب نسخة",
  deleteAccount: "حذف الحساب",
  deleteDescription: "اطلب منا محو ملفك ومستنداتك. سيكون لديك وقت لتغيير رأيك.",
} satisfies Translation<typeof en>;
