import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard";

export default {
  title: "Přehled",
  status: "Stav: ",
  planStatus: { trialing: "Zkušební období", active: "Aktivní", past_due: "Po splatnosti", free: "Bezplatný tarif" },
  daysLeft: (days: number) =>
    plural("cs", days, { one: `Zbývá ${days} den`, few: `Zbývají ${days} dny`, many: `Zbývá ${days} dne`, other: `Zbývá ${days} dní` }),
  plan: "Tarif",
  trialEnds: (daysLeft: string) => `Zkušební období končí <date></date> (${daysLeft})`,
  nextBillingDate: "Další fakturace: <date></date>",
  choosePlan: "Vyberte tarif",
  manageBilling: "Spravovat fakturaci",
  askOwnerToChoosePlan: "O výběr tarifu požádejte vlastníka nebo správce vaší společnosti.",
  trialEndsOn: (daysLeft: string) => `Vaše bezplatné zkušební období končí <date></date> (${daysLeft}).`,
  choosePlanToKeepVacancies: "Vyberte tarif, aby vaše nabídky práce zůstaly otevřené",
  subscriptionEnded:
    "Vaše předplatné skončilo. Používáte bezplatný tarif: nabídky práce nad jeho limit jsou pozastaveny a změny u uchazečů jsou vypnuty.",
  stage: "Fáze",
  total: "Celkem",
  viewAll: "Zobrazit vše",
  enterYourCode: "Zadejte kód",
  completeTwoStepCheck: "Dokončete dvoufázové ověření",
} satisfies Translation<typeof en>;
