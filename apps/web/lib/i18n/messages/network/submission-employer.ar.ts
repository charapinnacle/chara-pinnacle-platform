import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-employer";

export default {
  emptyTitle: "لم يتم ترشيح أي مرشح بعد",
  emptyDescription: "يظهر هنا المرشحون الذين يقترحهم الشركاء الذين اخترتهم بعد أن يوافق كل مرشح على ترشيحه.",
  seeSelectedPartners: "عرض الشركاء المختارين لطلب الاحتياج هذا",
  noMatch: "لا يوجد مرشحون يطابقون هذا الفلتر",
  clearFilter: "مسح الفلتر",
  pagination: "التنقل بين الصفحات",
  previousPage: "الصفحة السابقة",
  pageOf: (page: number, last: number) => `الصفحة ${page} من ${last}`,
  nextPage: "الصفحة التالية",
  heading: "المرشحون المُرشَّحون",
  noneYet: "لم يتم ترشيح أي مرشح بعد. يظهر هنا مرشحو الشريك المختار بعد موافقتهم.",
  submittedCount: (count: number) =>
    `${plural("ar", count, {
      zero: "لا يوجد مرشحون",
      one: "مرشح واحد",
      two: "مرشحان",
      few: `${formatCount(count, "ar")} مرشحين`,
      many: `${formatCount(count, "ar")} مرشحًا`,
      other: `${formatCount(count, "ar")} مرشح`,
    })} من الشركاء.`,
  byPartner: (partner: string, count: string) => `مُرشَّحون من ${partner}: ${count}`,
  seeSubmitted: "عرض المرشحين المُرشَّحين",
} satisfies Translation<typeof en>;
