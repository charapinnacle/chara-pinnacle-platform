import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-network";

export default {
  eyebrow: "شبكة الشركاء",
  heading: "لشركات الاستقدام وشركات توريد العمالة",
  forPartnersLink: "كيف تعمل المنصة للشركاء",
  forPartnersLead: "أدرج شركتك في أدلة الشركاء، حيث يبحث أصحاب العمل عن شركاء الاستقدام وتوريد العمالة.",
  howItWorks: "كيف تعمل",
  getStarted: "ابدأ الآن",
  recruitmentHeading: "شركات الاستقدام",
  recruitmentText: "أدرج شركتك حيث يبحث أصحاب العمل عن شركاء الاستقدام حسب البلد والمهنة والقطاع.",
  staffingHeading: "شركات توريد العمالة",
  staffingText: "اعرض العمال الذين يمكنك توفيرهم وأين، ليجدك أصحاب العمل عندما يحتاجون إلى موظفين.",
  employersHeading: "اعثر على شركاء الاستقدام وتوريد العمالة.",
  employersText:
    "ابحث في أدلة شركات الاستقدام وشركات توريد العمالة حسب البلد والمهنة والقطاع واللغة. تُرتَّب النتائج حسب عوامل التصفية التي تطابقها، ولا تدفع أي شركة مقابل ترتيب أعلى.",
  directories: (recruitment: string, staffing: string) =>
    `يجد أصحاب العمل الشركات المدرجة في أدلة الشركاء: <recruitment>${recruitment}</recruitment> و<staffing>${staffing}</staffing>.`,
  laterPhase: "ستتوفر احتياجات القوى العاملة وطلبات العمالة في مرحلة لاحقة.",
  jobOrders: "ينشر أصحاب العمل احتياجاتهم من القوى العاملة، وتجدها الشركات المدرجة على شكل <link>طلبات عمالة</link>.",
  recruitmentSignUp: "أنشئ حسابًا كشركة استقدام",
  staffingSignUp: "أنشئ حسابًا كشركة توريد عمالة",
  recruitmentBrowse: "تصفّح شركات الاستقدام",
  staffingBrowse: "تصفّح شركات توريد العمالة",
  steps: [
    { title: "سجّل", text: "أنشئ حساب شركة بصفتك شركة استقدام أو شركة توريد عمالة." },
    { title: "عرّف بشركتك", text: "أضف بيانات شركتك والبلدان التي تخدمها والمهن والقطاعات التي تعمل فيها." },
    { title: "احصل على الإدراج", text: "بعد مراجعة بيانات شركتك، يظهر ملفك في أدلة الشركاء التي يبحث فيها أصحاب العمل." },
  ],
} satisfies Translation<typeof en>;
