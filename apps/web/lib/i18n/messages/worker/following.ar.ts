import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./following";

export default {
  title: "الشركات التي تتابعها",
  description: "الشركات التي تتابعها، والأحدث أولًا. لا ترى الشركات إلا عدد متابعيها، ولا ترى أبدًا من هم.",
  emptyTitle: "لا تتابع أي شركة بعد",
  emptyWorker: "تابع شركة من صفحتها لتعرف بوظائفها الجديدة.",
  emptyOther: "تابع صاحب عمل من صفحته لتعرف بوظائفه الجديدة، أو شريكًا من ملفه ليبقى في متناولك.",
  findPartners: "ابحث عن شركاء الاستقدام",
} satisfies Translation<typeof en>;
