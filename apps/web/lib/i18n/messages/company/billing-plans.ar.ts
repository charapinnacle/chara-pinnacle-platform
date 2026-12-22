import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-plans";

export default {
  statuses: { trialing: "فترة تجريبية", active: "نشط", past_due: "متأخر السداد", canceled: "ملغى", paused: "متوقف مؤقتًا" },
  intervals: {
    month: { per: "شهريًا", every: "كل شهر", fromTo: "شهرًا بشهر" },
    year: { per: "سنويًا", every: "كل سنة", fromTo: "سنة بسنة" },
  },
  pricePer: (price: string, per: string) => `${price} ${per}`,
  priceLine: (pricePer: string) => `${pricePer}، غير شامل ضريبة القيمة المضافة`,
  shortPriceLine: (pricePer: string) => `${pricePer} غير شامل ضريبة القيمة المضافة`,
  days: (count: number) =>
    plural("ar", count, { zero: `${count} يوم`, one: "يوم واحد", two: "يومان", few: `${count} أيام`, many: `${count} يومًا`, other: `${count} يوم` }),
  freeTrial: (days: number) =>
    `فترة تجريبية مجانية لمدة ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })}`,
  upgradeTo: (plan: string) => `الترقية إلى ${plan}`,
  downgradeTo: (plan: string) => `الانتقال إلى الباقة الأدنى ${plan}`,
  facts: {
    freeMonthUntil: (date: string) => `شهر مجاني حتى ${date}`,
    freeMonthNoCharge: "لا حاجة إلى بطاقة ولن يُخصم أي مبلغ. اختر باقة للاستمرار بعد هذا التاريخ.",
    trialEnds: (date: string) => `تنتهي الفترة التجريبية في ${date}`,
    paymentFailed: (date: string) => `فشل الدفع في ${date}`,
    graceEnds: (date: string) => `تنتهي فترة السماح في ${date}`,
    paused: "متوقف مؤقتًا: تُطبَّق الباقة المجانية حتى استئناف الاشتراك",
    ends: (date: string) => `ينتهي في ${date}`,
    firstPayment: (price: string, date: string) => `الدفعة الأولى بقيمة ${price} غير شامل ضريبة القيمة المضافة في ${date}`,
    nextInvoice: (date: string) => `الفاتورة التالية في ${date}`,
  },
  noCardTrial: "تحصل الشركة الجديدة على شهرها الأول مجانًا في أصغر باقة ودون بطاقة. لن يُخصم أي مبلغ ما لم تختر باقة.",
  trialConversion: (plan: string) =>
    `عند انتهاء الفترة التجريبية، يتحول اشتراكك إلى الباقة المدفوعة ${plan} ويُخصم المبلغ تلقائيًا من وسيلة الدفع الخاصة بك.`,
  disclosures: {
    trialPeriod: "الفترة التجريبية",
    freeMonthLeft: (days: number) =>
      `تبقّى ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومان", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })} من شهرك الأول المجاني. لن يُخصم أي مبلغ قبل انتهائه.`,
    trialFree: (days: number) =>
      `${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومان", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })} مجانًا، تبدأ عند تأكيد بيانات الدفع.`,
    noTrial: "لا توجد فترة تجريبية مجانية: استُخدمت فترة تجريبية مجانية لهذه الشركة من قبل، لذا تستحق الدفعة الأولى فورًا.",
    priceAfterTrial: "السعر بعد الفترة التجريبية",
    price: "السعر",
    priceText: (priceLine: string) => `${priceLine}.`,
    billingFrequency: "دورية الفوترة",
    billedEvery: (every: string) => `تُصدر الفاتورة ${every}.`,
    automaticConversion: "التحويل التلقائي",
    startsAsPaid: (plan: string, every: string) => `يبدأ اشتراكك بالباقة المدفوعة ${plan} ويتجدد تلقائيًا ${every}.`,
    howToCancel: "طريقة الإلغاء",
    cancelBeforeTrialEnds: "افتح «إدارة الفوترة» في صفحة الفوترة وألغِ الاشتراك قبل انتهاء الفترة التجريبية، ولن يُخصم منك أي مبلغ.",
    cancelAnyTime: "افتح «إدارة الفوترة» في صفحة الفوترة لإلغاء الاشتراك في أي وقت.",
    noCommitment: "دون التزام طويل الأمد",
    noCommitmentText: (fromTo: string) => `يلزم وجود بطاقة للبدء. لا يوجد التزام طويل الأمد: يستمر الاشتراك ${fromTo} حتى تلغيه.`,
  },
} satisfies Translation<typeof en>;
