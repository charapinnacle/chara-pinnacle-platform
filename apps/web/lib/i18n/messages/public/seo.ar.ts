import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./seo";

const B = BRAND_NAME;

export default {
  legalIndexDescription: `الإصدار الحالي من كل مستند قانوني لـ ${B}، كالشروط وسياسة الخصوصية والقواعد، مع تاريخ نشره. المستندات متاحة بالإنجليزية.`,
  legalPageDescription: (title: string, version: number, date: string) =>
    `${title} من ${B}: الإصدار ${version}، نُشر في ${date}. المستند متاح بالإنجليزية فقط.`,
  recruitmentDirectory: {
    title: "ابحث عن شركاء استقدام",
    description: `ابحث عن شركات الاستقدام على ${B} حسب بلد الوجهة والمهنة وبلد المصدر والقطاع واللغة ونوع الاستقدام.`,
  },
  staffingDirectory: {
    title: "ابحث عن شركاء توريد العمالة",
    description: `ابحث عن شركات توريد العمالة على ${B} حسب السوق المخدومة والمهنة وبلد العمل والقطاع ونوع التوريد وحجم القوى العاملة.`,
  },
  forPartners: {
    title: "لشركات الاستقدام وتوريد العمالة",
    description: `كيف تُدرج شركات الاستقدام وتوريد العمالة نفسها على ${B}، حيث يبحث أصحاب العمل عن شركاء.`,
  },
  jobOrdersDescription: `كيف ينشر أصحاب العمل على ${B} طلبات الاحتياج كطلبات عمالة لشركات الاستقدام وتوريد العمالة، ومن يراها.`,
  findCompaniesDescription: `كيف تجد شركات الاستقدام وتوريد العمالة على ${B} أصحاب العمل الذين لديهم صفحة شركة عامة وطلبات عمالة مفتوحة.`,
  findWorkersDescription: `كيف يجد أصحاب العمل وشركات الاستقدام وتوريد العمالة على ${B} العمال الذين اختاروا الظهور، دون أسماء أو بيانات اتصال.`,
  requestWorkersDescription: `كيف يطلب أصحاب العمل على ${B} عمالًا من شركاء توريد العمالة: المهنة والعدد والمكان والبدء في طلب واحد.`,
  rankingDescription: `المعايير التي تحدد ترتيب شركاء الاستقدام وتوريد العمالة في عمليات البحث على ${B}، وما لا يؤثر فيه أبدًا.`,
  corridorsDescription: `من أين يستقدم شركاء الاستقدام وتوريد العمالة على ${B} العمال والبلدان التي يخدمونها، مع أعداد العمال المتاحين كنطاقات.`,
  corridor: {
    title: (source: string, destination: string) => `ممر القوى العاملة من ${source} إلى ${destination}`,
    description: (source: string, destination: string) =>
      `شركاء الاستقدام وتوريد العمالة على ${B} الذين يستقدمون العمال من ${source} لأصحاب العمل في ${destination}.`,
  },
  jobSearchDescription: (heading: string) => `${heading}: الوظائف الشاغرة لدى أصحاب العمل على ${B}، الأحدث أولًا، مع صاحب العمل والمكان والراتب.`,
  network: {
    title: (destination: string) => `شبكة القوى العاملة في ${destination}`,
    description: (destination: string) => `شركاء الاستقدام وتوريد العمالة على ${B} الذين يخدمون أصحاب العمل في ${destination}، حسب القطاع والمهنة والبلد.`,
  },
  listSeparator: "، ",
  partner: {
    kinds: {
      recruitment_company: "شركة استقدام",
      staffing_company: "شركة توريد عمالة",
    },
    title: (name: string, kind: string, country: string) => `${name} - ${kind} في ${country}`,
    summary: (name: string, kind: string, basedIn: string) => `${name}، ${kind} مقرها في ${basedIn}.`,
    summarySources: (name: string, kind: string, basedIn: string, sources: string) => `${name}، ${kind} مقرها في ${basedIn}، تستقدم العمال من ${sources}.`,
    summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name}، ${kind} مقرها في ${basedIn}، تخدم أصحاب العمل في ${served}.`,
    summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
      `${name}، ${kind} مقرها في ${basedIn}، تستقدم العمال من ${sources} لأصحاب العمل في ${served}.`,
  },
  company: {
    title: (name: string, country: string) => `${name} - شركة في ${country}`,
    titleIndustry: (name: string, industry: string, country: string) => `${name} - شركة في قطاع ${industry} في ${country}`,
    description: (name: string, country: string) => `الوظائف الشاغرة لدى ${name}، شركة مقرها في ${country}.`,
    descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
      `الوظائف الشاغرة لدى ${name}، شركة في قطاع ${industry} مقرها في ${country}.`,
  },
} satisfies Translation<typeof en>;
