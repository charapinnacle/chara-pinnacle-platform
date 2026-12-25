import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseKind: "اختر عامل أو صاحب عمل.",
  chooseAccountType: "اختر نوع حسابك.",
  enterPassword: "أدخل كلمة مرور.",
  passwordTooShort: (min: number) => `يجب ألا تقل كلمة المرور عن ${min} حرفًا.`,
  passwordTooLong: "كلمة المرور طويلة جدًا: استخدم 72 حرفًا على الأكثر.",
  enterYourPassword: "أدخل كلمة المرور.",
  invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  unconfirmed: "أكّد بريدك الإلكتروني قبل تسجيل الدخول.",
  enterCode: "أدخل الرمز المكوّن من 6 أرقام من تطبيق المصادقة.",
  wrongCode: "الرمز غير صحيح أو انتهت صلاحيته. حاول مرة أخرى.",
  wrongResetCode: "الرمز غير صحيح أو انتهت صلاحيته.",
  tooManyFactors: "يمكنك تسجيل جهازَي مصادقة على الأكثر.",
  aal2Required: "أدخل أولًا رمزًا من تطبيق المصادقة، ثم غيّر أجهزتك.",
  nameTaken: "تستخدم هذا الاسم بالفعل لجهاز آخر.",
  enterDeviceName: "أدخل اسمًا لهذا الجهاز.",
  deviceNameTooLong: "يجب ألا يزيد الاسم على 32 حرفًا.",
  firstFactorName: "المصادِق",
  backupFactorName: "احتياطي",
  enrolmentGone: "لم يعد هذا الإعداد صالحًا. أعد تحميل الصفحة للبدء من جديد.",
  breachedPassword: "ظهرت كلمة المرور هذه في تسريب للبيانات. اختر كلمة أخرى.",
  weakPassword: "اختر كلمة مرور أقوى.",
  samePassword: "اختر كلمة مرور مختلفة عن كلمتك الحالية.",
  otherSessionsKept:
    "تم تغيير كلمة المرور، لكن تعذّر تسجيل الخروج من أجهزتك الأخرى. اطلب رابط إعادة تعيين جديدًا وغيّرها مرة أخرى لإنهاء تلك الجلسات.",
  emailNotSent: "تعذّر إرسال رسالة التأكيد. لم يُنشأ حسابك. حاول مرة أخرى بعد بضع دقائق.",
} satisfies Translation<typeof en>;
