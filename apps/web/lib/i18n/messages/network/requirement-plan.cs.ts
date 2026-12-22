import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-plan";

export default {
  multiCountryOn: (plan: string) => `Více cílových zemí je k dispozici v tarifu ${plan}.`,
  multiCountryHigher: "Více cílových zemí je k dispozici ve vyšším tarifu.",
  makeRoom: "Pozastavte nebo uzavřete otevřený požadavek, abyste uvolnili místo.",
} satisfies Translation<typeof en>;
