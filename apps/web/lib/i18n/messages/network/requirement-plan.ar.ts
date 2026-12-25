import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-plan";

export default {
  multiCountryOn: (plan: string) => `تتوفر عدة دول وجهة في باقة ${plan}.`,
  multiCountryHigher: "تتوفر عدة دول وجهة في باقة أعلى.",
  makeRoom: "أوقف طلب احتياج مفتوحًا مؤقتًا أو أغلقه لإفساح المجال.",
} satisfies Translation<typeof en>;
