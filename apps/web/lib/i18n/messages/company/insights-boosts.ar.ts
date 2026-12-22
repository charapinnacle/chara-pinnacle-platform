import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boosts";

export default {
  title: "ترويج الملف",
  currentBoost: "الترويج الحالي",
  boostedUntil: (date: string) => `ملفك مُروَّج حتى <time>${date}</time>.`,
  paidUntil: (date: string) => `ترويجك مدفوع ويستمر حتى <time>${date}</time>.`,
  notBoosted: "ملفك غير مُروَّج.",
  howItShows:
    "يظهر الملف المُروَّج، مع وسم «مُروَّج»، في منطقة منفصلة فوق نتائج دليلك كلما طابق جميع عوامل تصفية البحث، بحد أقصى ثلاث شركات في المرة الواحدة. الدفع لا يغيّر ترتيب النتائج أبدًا. <link>كيف تُرتَّب النتائج</link>",
  boosts: "الترويجات",
  paymentsLater: "يمكن شراء الترويجات بعد إعداد المدفوعات.",
  membersCannotBuy: "لا يمكن شراء الترويج إلا لمالك شركتك ومسؤوليها.",
  startsAfterCurrent: "يبدأ الترويج الذي تشتريه الآن عند انتهاء الترويج الحالي.",
  days: (days: number) =>
    plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومان", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` }),
  priceLine: (price: string, days: number) =>
    `${price} لمدة ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })}، غير شامل ضريبة القيمة المضافة`,
  vatNote: "تُضاف ضريبة القيمة المضافة عند الدفع. الترويج دفعة لمرة واحدة: لا يتجدد ولا يغيّر باقتك.",
  boostedLabel: "مُروَّج",
  boostedCompanies: "شركات مُروَّجة",
  railNote: "موضع مدفوع. تظهر هنا، بمعزل عن النتائج، الشركات المُروَّجة التي تطابق بحثك؛ والدفع لا يغيّر ترتيب النتائج أبدًا.",
  rankingBoostCopy:
    "يمكن لشركة الاستقدام أو شركة توريد العمالة الدفع مقابل ترويج ملفها. تظهر حتى ثلاث شركات مُروَّجة تطابق جميع عوامل تصفية بحثك في منطقة منفصلة فوق النتائج، وتحمل كل منها وسم «مُروَّج»؛ وعندما تتطابق شركات أكثر، تتناوب كل ساعة. لا يغيّر الترويج أبدًا ترتيب النتائج ولا ظهور أي شركة فيها.",
  basedIn: (country: string) => `المقر: ${country}`,
  marketsServed: (countries: string) => `الأسواق المخدومة: ${countries}`,
  recruitsFor: (countries: string) => `توظّف لصالح: ${countries}`,
  staffingTypes: (types: string) => `أنواع توريد العمالة: ${types}`,
  occupations: (names: string) => `المهن: ${names}`,
  failure: "تعذّر بدء الدفع. لم يُخصم أي مبلغ. حاول مرة أخرى.",
  refusals: {
    notListed: "يمكن لشركتك شراء ترويج بعد إدراج ملفها.",
    boostsOff: "لا يمكن شراء الترويجات حاليًا.",
    notSoldOnline: "لا يمكن شراء هذا الترويج عبر الإنترنت. أعد تحميل الصفحة لرؤية الترويجات المعروضة للبيع.",
    otherType: "هذا الترويج مخصص لنوع آخر من الشركات.",
    suspended: "هذه المؤسسة معلّقة، لذا لا يمكنها شراء ترويج.",
  },
} satisfies Translation<typeof en>;
