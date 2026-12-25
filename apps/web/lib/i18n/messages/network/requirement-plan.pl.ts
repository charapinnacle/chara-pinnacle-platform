import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-plan";

export default {
  multiCountryOn: (plan: string) => `Kilka krajów docelowych jest dostępnych w planie ${plan}.`,
  multiCountryHigher: "Kilka krajów docelowych jest dostępnych w wyższym planie.",
  makeRoom: "Wstrzymaj lub zamknij otwarte zapotrzebowanie, aby zwolnić miejsce.",
} satisfies Translation<typeof en>;
