import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-labels";

export default {
  types: { cv: "CV", certificate: "Sertifikatas" },
  expired: "Nebegalioja",
  expiresToday: "Baigia galioti šiandien",
  expiresInDays: (days: number) =>
    `Baigs galioti po ${days} ${plural("lt", days, { one: "dienos", few: "dienų", many: "dienos", other: "dienų" })}`,
  ready: "Paruošta",
  rejected: "Failas atmestas: tai netinkamas PDF, JPG ar PNG failas arba jis neišlaikė virusų patikros",
  checking: "Failas tikrinamas",
  notFinished: "Įkėlimas nebaigtas",
  shareUnknown:
    "Nepavyko patikrinti, ar šiuo dokumentu pasidalyta. Jei taip, jį ištrynus darbdaviai nebegalės pasiekti nė vieno kartu su juo pateikto dokumento.",
  sharedWith: (count: number) =>
    `Paraiškų, kuriose pasidalyta šiuo dokumentu: ${count}. Jį ištrynus darbdaviai nebegalės pasiekti nė vieno tose paraiškose pateikto dokumento.`,
} satisfies Translation<typeof en>;
