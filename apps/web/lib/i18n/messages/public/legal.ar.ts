import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  indexLead: "الإصدار الحالي من كل مستند، مع تاريخ نشره.",
  indexEnglishOnly: "المستندات القانونية متاحة باللغة الإنجليزية فقط، والنص الإنجليزي هو النص الملزم.",
  cityNamesCredit: "أسماء المدن من <link>GeoNames</link>، بترخيص CC BY 4.0",
  documentEnglishOnly: "هذا المستند متاح باللغة الإنجليزية فقط، والنص الإنجليزي هو النص الملزم.",
  rankingEnglishOnly: "هذه الصفحة متاحة باللغة الإنجليزية فقط.",
  versionPublished: (version: number, date: string) => `الإصدار ${version} · نُشر في ${date}`,
  versionDate: (version: number, date: string) => `الإصدار ${version} · ${date}`,
  onThisPage: "في هذه الصفحة",
  whatChanged: "ما الذي تغيّر:",
  privacyContacts: "جهات الاتصال للأسئلة المتعلقة ببياناتك",
  changeLog: "سجل التغييرات",
  olderVersions: "الإصدارات الأقدم متاحة عند الطلب.",
} satisfies Translation<typeof en>;
