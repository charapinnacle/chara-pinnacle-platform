import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./steps";

export default {
  journeys: {
    company: ["الشركة", "الأمان", "جاهز"],
    partner: ["الشركة", "أين تقدّم خدماتك", "ما تقدّمه", "الالتزامات", "الأمان", "جاهز"],
    worker: ["ملفك", "جاهز"],
  },
  partnerHints: [
    "الاسم والبلد والتسجيل",
    "البلدان التي تعمل معها",
    "المهن وطريقة الاستقدام",
    "التزام تحمّل صاحب العمل للرسوم",
    "التحقق بخطوتين",
    "الإرسال للمراجعة",
  ],
  stepOf: (step: number, total: number) => `الخطوة ${step} من ${total}: `,
  done: "مكتملة",
  moreInformationRequested: "مطلوب مزيد من المعلومات",
  moreInformationRequestedNote: "مطلوب مزيد من المعلومات",
  settingUp: "إعداد حسابك",
  eachStepSaved: "تُحفظ كل خطوة عند المتابعة. يراجع فريقنا شركتك قبل إدراجها.",
} satisfies Translation<typeof en>;
