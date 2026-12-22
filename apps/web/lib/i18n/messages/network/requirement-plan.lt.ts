import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-plan";

export default {
  multiCountryOn: (plan: string) => `Kelios paskirties šalys galimos su planu ${plan}.`,
  multiCountryHigher: "Kelios paskirties šalys galimos su aukštesniu planu.",
  makeRoom: "Pristabdykite arba uždarykite atvirą poreikį, kad atsilaisvintų vietos.",
} satisfies Translation<typeof en>;
