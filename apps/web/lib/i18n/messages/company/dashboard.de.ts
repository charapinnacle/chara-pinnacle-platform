import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./dashboard";

export default {
  title: "Übersicht",
  status: "Status: ",
  planStatus: { trialing: "Testphase", active: "Aktiv", past_due: "Zahlung überfällig", free: "Kostenloser Tarif" },
  daysLeft: (days: number) => plural("de", days, { one: `Noch ${days} Tag`, other: `Noch ${days} Tage` }),
  plan: "Tarif",
  trialEnds: (daysLeft: string) => `Testphase endet am <date></date> (${daysLeft})`,
  nextBillingDate: "Nächste Abrechnung am <date></date>",
  choosePlan: "Tarif wählen",
  manageBilling: "Abrechnung verwalten",
  askOwnerToChoosePlan: "Wenden Sie sich an einen Inhaber oder Administrator Ihres Unternehmens, um einen Tarif zu wählen.",
  trialEndsOn: (daysLeft: string) => `Ihre kostenlose Testphase endet am <date></date> (${daysLeft}).`,
  choosePlanToKeepVacancies: "Wählen Sie einen Tarif, damit Ihre Stellen geöffnet bleiben",
  subscriptionEnded:
    "Ihr Abonnement ist beendet. Sie nutzen den kostenlosen Tarif: Stellen über dessen Limit sind pausiert und Änderungen an Bewerbern sind deaktiviert.",
  stage: "Phase",
  total: "Gesamt",
  viewAll: "Alle anzeigen",
  enterYourCode: "Code eingeben",
  completeTwoStepCheck: "Bestätigung in zwei Schritten abschließen",
} satisfies Translation<typeof en>;
