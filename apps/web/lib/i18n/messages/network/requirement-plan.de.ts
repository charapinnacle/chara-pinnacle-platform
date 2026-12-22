import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-plan";

export default {
  multiCountryOn: (plan: string) => `Mehrere Zielländer sind im Tarif ${plan} verfügbar.`,
  multiCountryHigher: "Mehrere Zielländer sind in einem höheren Tarif verfügbar.",
  makeRoom: "Pausieren oder schließen Sie einen offenen Bedarf, um Platz zu schaffen.",
} satisfies Translation<typeof en>;
