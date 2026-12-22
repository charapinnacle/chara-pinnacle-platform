import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./account-closure";

export default {
  couldNotRequest: "Nepavyko pateikti ištrynimo prašymo",
  couldNotCancel: "Nepavyko atšaukti ištrynimo",
  requested: (requestedOn: string, erasesOn: string) => `Ištrynimo paprašyta ${requestedOn}. Jūsų duomenys bus ištrinti ${erasesOn}.`,
  inProgress: "Atšaukimo laikas baigėsi, duomenys jau trinami.",
  cancelled: "Ištrynimas atšauktas",
  cancelDeletion: "Atšaukti ištrynimą",
  deleteAccount: "Ištrinti paskyrą",
  confirmTitle: "Ištrinti jūsų paskyrą?",
  confirmBody: (days: number) =>
    `Jūsų profilis ir dokumentai bus ištrinti po ${days} ${plural("lt", days, { one: "dienos", few: "dienų", many: "dienos", other: "dienų" })}. Jūsų paraiškos liks darbdaviams, bet be jūsų vardo. Iki tol bet kada galite atšaukti.`,
  cancel: "Atšaukti",
  requestedToast: "Ištrynimo paprašyta",
  requestDeletion: "Prašyti ištrinti",
  coolingOffEnded: "Atšaukimo laikas baigėsi. Jūsų paskyra trinama.",
  rateLimited: "Šiandien prašėte per dažnai. Bandykite dar kartą rytoj.",
  platformStaff: "Jūsų paskyrai priskirtas platformos vaidmuo. Pirmiausia paprašykite administratoriaus jį pašalinti.",
} satisfies Translation<typeof en>;
