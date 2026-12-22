import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./start";

const B = BRAND_NAME;

export default {
  welcomeTitle: "مرحبًا",
  company: {
    title: "أخبرنا عن شركتك",
    partnerDescription: "يراجع فريقنا هذه البيانات قبل إدراج شركتك. يمكنك تعديل معظمها لاحقًا.",
    employerDescription: "هكذا يراك المرشحون. يمكنك تعديل معظمها لاحقًا.",
  },
  worker: {
    title: "أنشئ CHARA Passport الخاص بك",
    description: "ملف واحد لكل طلبات التوظيف. لا يراه صاحب العمل إلا عندما تتقدم إلى إحدى وظائفه.",
  },
  chooseKind: {
    title: "اختر نوع حسابك",
    description: `أخبرنا كيف ستستخدم ${B} ووافق على المستندات الخاصة بذلك لإكمال إنشاء حسابك.`,
  },
  setUp: {
    worker: "أعدّ حسابك كعامل",
    company: "أعدّ حسابك كصاحب عمل",
    recruitment_company: "أعدّ حسابك كشركة استقدام",
    staffing_company: "أعدّ حسابك كشركة توريد عمالة",
  },
  documentChanged: "تغيّر مستند وافقت عليه عند التسجيل، أو لم يُسجَّل. وافق على النسخة الحالية للمتابعة.",
  acceptAndContinue: "موافقة ومتابعة",
  security: {
    title: "أمّن حسابك",
    description: `بصفتك المالك يمكنك الاطلاع على مستندات المتقدمين وفوترة شركتك، لذلك تطلب ${B} رمزًا من تطبيق المصادقة قبل فتحها. يستغرق ذلك دقيقة تقريبًا.`,
  },
  welcome: {
    title: (name: string) => `مرحبًا بك في ${B}، ${name}`,
    companyDescription: "تم إعداد شركتك وحسابك محمي. اختر من أين تبدأ.",
    workerDescription: "أصبح CHARA Passport الخاص بك جاهزًا. اختر من أين تبدأ.",
    companyTiles: {
      postJob: { title: "انشر وظيفتك الأولى", text: "صِف الدور وانشره." },
      invite: { title: "ادعُ فريقك", text: "وظّف بالتعاون مع زملائك." },
      plan: { title: "راجع باقتك", text: "قارن الباقات واختر ما يناسبك." },
    },
    workerTiles: {
      search: { title: "ابحث عن وظائف", text: "اعثر على وظائف تناسب مهاراتك." },
      passport: { title: "أكمل CHARA Passport الخاص بك", text: "أضف مهنتك ومهاراتك ولغاتك." },
      availability: { title: "حدّد موعد توفرك", text: "أخبر أصحاب العمل متى يمكنك البدء." },
    },
  },
} satisfies Translation<typeof en>;
