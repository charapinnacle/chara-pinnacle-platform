import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./corridors";

export default {
  workersAvailable: "العمال المتاحون",
  recruitmentPartners: "شركاء الاستقدام",
  staffingPartners: "شركاء توريد العمالة",
  signInToSee: "سجّل الدخول لرؤية العمال المتاحين",
  fewerThan: (min: number) => `أقل من ${min}`,
  notShownYet: "لا يُعرض بعد",
  figuresAsOf: (date: string) => `الأرقام حتى ${date}.`,
  seeNetwork: (country: string) => `اطّلع على شبكة القوى العاملة في ${country}`,
  to: "إلى",
  pair: (source: string, destination: string) => `من ${source} إلى ${destination}`,
  index: {
    title: "ممرات القوى العاملة",
    lead: "البلدان التي يستقدم منها شركاء الاستقدام وتوريد العمالة المدرجون العمال، والبلدان التي يوظّفون لها. كل رقم مأخوذ من ملفات الشركاء وإعلاناتهم.",
    threshold: (min: number) =>
      `يُدرج الممر عندما يبلغ عدد الشركاء العاملين فيه ${min} أو أكثر. تُعرض الأعداد التي تقل عن ${min} على أنها «أقل من ${min}»، ويُعرض عدد العمال المتاحين كنطاق للمستخدمين المسجلين عندما يبلغ عدد الشركاء الذين يعرضون عمالًا في الممر ${min} أو أكثر.`,
    filter: "تصفية الممرات",
    destinationCountry: "بلد الوجهة",
    allDestinations: "كل الوجهات",
    sourceCountry: "بلد المصدر",
    allSources: "كل بلدان المصدر",
    applyFilters: "تطبيق الفلاتر",
    noMatchTitle: "لا توجد ممرات تطابق البلدان المختارة",
    noneTitle: "لا توجد ممرات لعرضها بعد",
    noMatchText: "جرّب بلدًا آخر، أو اعرض كل الممرات.",
    noneText: (min: number) => `يُعرض الممر عندما يبلغ عدد الشركاء المدرجين العاملين فيه ${min} أو أكثر.`,
    showEvery: "عرض كل الممرات",
    corridors: "الممرات",
  },
  corridor: {
    description: (source: string, destination: string) => `شركاء الاستقدام وتوريد العمالة الذين يستقدمون العمال من ${source} لأصحاب العمل في ${destination}.`,
    figures: "أرقام الممر",
    industries: "القطاعات",
    suppressed: (min: number) => `يعمل في هذا الممر أقل من ${min} من الشركاء المدرجين، لذلك لا تُعرض أرقامه بعد.`,
    seeRecruitment: "عرض شركاء الاستقدام",
    seeStaffing: "عرض شركاء توريد العمالة",
    footnote: (min: number) =>
      `تُعرض الأعداد التي تقل عن ${min} على أنها «أقل من ${min}». العمال المتاحون نطاق مأخوذ من الإعلانات التي أكدها الشركاء مؤخرًا، ويُعرض للمستخدمين المسجلين عندما يبلغ عدد الشركاء الذين يعرضون عمالًا هنا ${min} أو أكثر.`,
  },
  network: {
    breadcrumb: (country: string) => `الشبكة في ${country}`,
    title: (country: string) => `شبكة القوى العاملة في ${country}`,
    description: (country: string) => `شركاء الاستقدام وتوريد العمالة الذين يخدمون أصحاب العمل في ${country}، حسب القطاع والمهنة.`,
    emptyTitle: (country: string) => `لا توجد شبكة لعرضها في ${country} بعد`,
    emptyText: (min: number) => `يُعرض القطاع عندما يبلغ عدد الشركاء المدرجين الذين يخدمونه هنا ${min} أو أكثر.`,
    seeAll: "عرض كل الممرات",
    occupationsIn: (industry: string) => `المهن في قطاع ${industry}`,
    recruitmentBySource: "شركات الاستقدام حسب البلد الذي تستقدم منه العمال",
    staffingByBase: "شركات توريد العمالة حسب البلد الذي يقع فيه مقرها",
    countryCompanies: (country: string, count: number) =>
      `${country}: ${plural("ar", count, {
        zero: `${formatCount(count, "ar")} شركة`,
        one: "شركة واحدة",
        two: "شركتان",
        few: `${formatCount(count, "ar")} شركات`,
        many: `${formatCount(count, "ar")} شركة`,
        other: `${formatCount(count, "ar")} شركة`,
      })}`,
    noCountry: (min: number) => `لا يوجد بعد بلد يبلغ فيه عدد الشركات ${min} أو أكثر`,
    footnote: (min: number) =>
      `تُعرض الأعداد التي تقل عن ${min} على أنها «أقل من ${min}»، ولا تُدرج القطاعات والمهن والبلدان التي يقل فيها عدد الشركاء عن ${min}. يُعرض العمال المتاحون للمستخدمين المسجلين. ستتوفر لاحقًا خريطة تفاعلية للشبكة.`,
  },
} satisfies Translation<typeof en>;
