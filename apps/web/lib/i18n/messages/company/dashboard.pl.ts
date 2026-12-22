import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard";

export default {
  title: "Pulpit",
  status: "Status: ",
  planStatus: { trialing: "Okres próbny", active: "Aktywny", past_due: "Zaległa płatność", free: "Plan bezpłatny" },
  daysLeft: (days: number) =>
    plural("pl", days, { one: `Został ${days} dzień`, few: `Zostały ${days} dni`, many: `Zostało ${days} dni`, other: `Zostało ${days} dnia` }),
  plan: "Plan",
  trialEnds: (daysLeft: string) => `Okres próbny kończy się <date></date> (${daysLeft})`,
  nextBillingDate: "Następne rozliczenie: <date></date>",
  choosePlan: "Wybierz plan",
  manageBilling: "Zarządzaj rozliczeniami",
  askOwnerToChoosePlan: "Aby wybrać plan, skontaktuj się z właścicielem lub administratorem swojej firmy.",
  trialEndsOn: (daysLeft: string) => `Twój bezpłatny okres próbny kończy się <date></date> (${daysLeft}).`,
  choosePlanToKeepVacancies: "Wybierz plan, aby twoje oferty pracy pozostały otwarte",
  subscriptionEnded:
    "Twoja subskrypcja wygasła. Korzystasz z planu bezpłatnego: oferty pracy ponad jego limit są wstrzymane, a zmiany dotyczące kandydatów są wyłączone.",
  stage: "Etap",
  total: "Łącznie",
  viewAll: "Zobacz wszystkie",
  enterYourCode: "Wpisz kod",
  completeTwoStepCheck: "Przejdź weryfikację dwuetapową",
} satisfies Translation<typeof en>;
