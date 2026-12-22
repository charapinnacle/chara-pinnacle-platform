import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard";

export default {
  title: "Suvestinė",
  status: "Būsena: ",
  planStatus: { trialing: "Bandomasis laikotarpis", active: "Aktyvus", past_due: "Pradelstas mokėjimas", free: "Nemokamas planas" },
  daysLeft: (days: number) =>
    plural("lt", days, { one: `Liko ${days} diena`, few: `Liko ${days} dienos`, many: `Liko ${days} dienos`, other: `Liko ${days} dienų` }),
  plan: "Planas",
  trialEnds: (daysLeft: string) => `Bandomasis laikotarpis baigiasi <date></date> (${daysLeft})`,
  nextBillingDate: "Kita atsiskaitymo data: <date></date>",
  choosePlan: "Pasirinkite planą",
  manageBilling: "Tvarkyti atsiskaitymą",
  askOwnerToChoosePlan: "Kreipkitės į savo įmonės savininką arba administratorių, kad pasirinktų planą.",
  trialEndsOn: (daysLeft: string) => `Jūsų nemokamas bandomasis laikotarpis baigiasi <date></date> (${daysLeft}).`,
  choosePlanToKeepVacancies: "Pasirinkite planą, kad jūsų darbo skelbimai liktų atviri",
  subscriptionEnded:
    "Jūsų prenumerata baigėsi. Naudojatės nemokamu planu: jo limitą viršijantys darbo skelbimai sustabdyti, o kandidatų pakeitimai išjungti.",
  stage: "Etapas",
  total: "Iš viso",
  viewAll: "Žiūrėti visus",
  enterYourCode: "Įveskite kodą",
  completeTwoStepCheck: "Atlikite dviejų veiksmų patvirtinimą",
} satisfies Translation<typeof en>;
