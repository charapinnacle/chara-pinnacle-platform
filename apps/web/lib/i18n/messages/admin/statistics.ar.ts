import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./statistics";

export default {
  title: "الإحصاءات",
  intro: "طلبات التوظيف حسب المرحلة، بالأعداد فقط. الأيام بتوقيت UTC، شاملةً يومَي البداية والنهاية، بحد أقصى 366 يومًا.",
  introWithPartners:
    "طلبات التوظيف حسب المرحلة وعمليات البحث عن الشركاء وشبكة الشركاء، بالأعداد فقط. الأيام بتوقيت UTC، شاملةً يومَي البداية والنهاية، بحد أقصى 366 يومًا.",
  from: "من",
  to: "إلى",
  show: "عرض",
  partnerSearches: "عمليات البحث عن الشركاء",
  partnerNetwork: "شبكة الشركاء",
  partnerNetworkIntro:
    "المؤسسات الشريكة ومراجعتها والإشراف عليها، وعمليات البحث والحفظ والمتابعة لكل فترة، بنطاق وفترة خاصين بها. لا تُعرض القيمة التي تقل عن حد الخصوصية.",
  stages: {
    caption: (from: string, to: string) => `طلبات التوظيف المُنشأة من ${from} إلى ${to}`,
    stage: "المرحلة",
    applications: "طلبات التوظيف",
    allStages: "جميع المراحل",
  },
  searches: {
    kinds: {
      recruitment: "عمليات البحث عن شركاء الاستقدام",
      staffing: "عمليات البحث عن شركاء توريد العمالة",
      available_workforce: "عمليات البحث عن القوى العاملة المتاحة",
      employers: "عمليات البحث عن أصحاب العمل",
    },
    caption: (label: string, from: string, to: string) => `${label} من ${from} إلى ${to}`,
    zeroCaption: (label: string, from: string, to: string) => `${label} بلا نتائج حسب الوجهة من ${from} إلى ${to}`,
    searches: "عمليات البحث",
    count: "العدد",
    share: "النسبة",
    withResults: "بنتيجة واحدة على الأقل",
    withoutResults: "بلا نتائج",
    all: "جميع عمليات البحث",
    destination: "الوجهة",
    searchesWithoutResults: "عمليات البحث بلا نتائج",
    noDestination: (min: number) => `لا توجد وجهة لها ${min} عمليات بحث أو أكثر بلا نتائج.`,
  },
} satisfies Translation<typeof en>;
