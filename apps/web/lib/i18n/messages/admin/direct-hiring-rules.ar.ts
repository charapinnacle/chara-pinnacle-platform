import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./direct-hiring-rules";

export default {
  title: "قواعد التوظيف المباشر",
  intro:
    "لكل بلد مصدر، ولكل وجهة اختياريًا، تحدد القاعدة ما إذا كان يجوز لأصحاب العمل توظيف العمال مباشرة، أو يلزمهم شريك مرخّص، أو لا يجوز لهم التوظيف المباشر. بلد المصدر هو البلد الذي يقيم فيه العامل حاليًا. البلد الذي لا قاعدة له يسمح بالتوظيف المباشر مع الإشعار العام من إعدادات المنصة. لا تضع القواعد إلا بعد مراجعة قانونية؛ تبقى قنوات الشركاء متاحة أيًا كانت القاعدة.",
  rules: {
    allowed: "التوظيف المباشر مسموح",
    licensed_partner_required: "يلزم شريك مرخّص",
    blocked: "التوظيف المباشر محظور",
  },
  allDestinations: "جميع الوجهات",
  list: {
    title: "القواعد",
    description: "قاعدة واحدة لكل بلد مصدر ووجهة. القاعدة الخاصة بوجهة واحدة تسبق القاعدة الخاصة بجميع وجهات بلد المصدر نفسه.",
    empty: "لا توجد قواعد بعد، والتوظيف المباشر مسموح مع الإشعار العام",
    columns: ["البلدان", "القاعدة", "الإشعار", "الرأي القانوني", "آخر تغيير", "الإجراءات"],
    toDestination: (destination: string) => `إلى ${destination}`,
    changedToday: "آخر تغيير اليوم",
    changedDaysAgo: (days: number) =>
      `آخر تغيير قبل ${plural("ar", days, { zero: `${formatCount(days, "ar")} يوم`, one: "يوم واحد", two: "يومين", few: `${formatCount(days, "ar")} أيام`, many: `${formatCount(days, "ar")} يومًا`, other: `${formatCount(days, "ar")} يوم` })}`,
    by: (name: string) => ` بواسطة ${name}`,
    reviewDue: "تستحق المراجعة",
  },
  dialog: {
    failure: "لم تُحفظ القاعدة",
    edit: (pair: string) => `تعديل<sr> قاعدة ${pair}</sr>`,
    editTitle: (pair: string) => `تعديل قاعدة ${pair}`,
    add: "إضافة قاعدة",
    addTitle: "إضافة قاعدة جديدة",
    intro:
      "لا تضع قاعدة إلا بعد مراجعة قانونية. يظهر الإشعار لأصحاب العمل والعمال، ولا يرى مرجع الرأي القانوني إلا المسؤولون. هذه ليست استشارة قانونية لأي أحد.",
    sourceCountry: "بلد المصدر",
    destination: "الوجهة",
    destinationCountry: "بلد الوجهة",
    sourceHint: "البلد الذي يقيم فيه العامل حاليًا، وليس الجنسية أبدًا.",
    chooseCountry: "اختر بلدًا",
    noCountry: "لا يوجد بلد مطابق",
    destinationHint: "اتركه على «جميع الوجهات» لقاعدة تنطبق على كل بلدان العمل.",
    rule: "القاعدة",
    chooseRule: "اختر قاعدة",
    notice: "الإشعار",
    noticeHint: (min: number, max: number) => `يظهر حيث تنطبق القاعدة. من ${min} إلى ${formatCount(max, "ar")} حرف، فقرة واحدة.`,
    reference: "مرجع الرأي القانوني",
    referenceHint: (max: number) => `مطلوب. الرأي الذي تستند إليه هذه القاعدة، من 1 إلى ${max} حرف.`,
    save: "حفظ القاعدة",
    saved: "تم حفظ القاعدة",
  },
  remove: {
    button: (pair: string) => `حذف<sr> قاعدة ${pair}</sr>`,
    title: (pair: string) => `حذف قاعدة ${pair}`,
    failure: "لم تُحذف القاعدة",
    done: "تم حذف القاعدة",
    submit: "حذف القاعدة",
    consequencePair: (source: string, destination: string) =>
      `العمال المقيمون في ${source} والمُوظَّفون للعمل في ${destination} سيخضعون بعد ذلك لقاعدة ${source} لجميع الوجهات، أو للإعداد الافتراضي إن لم توجد: التوظيف المباشر مسموح مع الإشعار العام.`,
    consequenceSource: (source: string) =>
      `تعود ${source} إلى الإعداد الافتراضي: التوظيف المباشر مسموح مع الإشعار العام، إلا حيث تبقى قاعدة لوجهة واحدة.`,
  },
  history: {
    title: "التغييرات",
    description: "آخر 50 تغييرًا، الأحدث أولًا، مع المسؤول والسبب.",
    empty: "لم تُسجَّل أي تغييرات",
    caption: "تغييرات قواعد التوظيف المباشر، الأحدث أولًا",
    columns: ["الوقت", "المسؤول", "التغيير", "السبب"],
    formerAdministrator: "مسؤول سابق",
    noneRecorded: "لم يُسجَّل",
    pair: (source: string, destination: string) => `${source} إلى ${destination}`,
    allDestinations: "جميع الوجهات",
    added: (pair: string, rule: string) => `أُضيفت ${pair}: ${rule}`,
    deleted: (pair: string, rule: string) => `حُذفت ${pair}: ${rule}`,
    changed: (pair: string, changes: string) => `عُدّلت ${pair}: ${changes}`,
    ruleChange: (from: string, to: string) => `القاعدة من ${from} إلى ${to}`,
    noticeChange: "الإشعار",
    opinionChange: (from: string, to: string) => `الرأي القانوني من ${from} إلى ${to}`,
    separator: "؛ ",
    changedARule: "عُدّلت قاعدة",
  },
} satisfies Translation<typeof en>;
