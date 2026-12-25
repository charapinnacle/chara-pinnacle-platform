import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./pricing-page";

const B = BRAND_NAME;

export default {
  title: `Wählen Sie, wie Sie mit ${B} wachsen möchten`,
  workers: "Arbeitskräfte",
  alwaysFree: "Immer kostenlos",
  workersNeverPay: "Arbeitskräfte zahlen nie für ihr Profil, die Stellensuche oder Bewerbungen.",
  workerFeatures: ["Profil für Arbeitskräfte", "CHARA Passport", "Jobs suchen", "Bewerben", "Jobs merken", "Bewerbungen verwalten"],
  createWorkerProfile: "Profil als Arbeitskraft erstellen",
  companies: "Unternehmen",
  types: {
    employer: { tab: "Arbeitgeber", list: "Tarife für Arbeitgeber" },
    recruitment_company: { tab: "Personalvermittler", list: "Tarife für Personalvermittler" },
    staffing_company: { tab: "Zeitarbeitsunternehmen", list: "Tarife für Zeitarbeitsunternehmen" },
  },
  tabsLabel: "Tarife nach Unternehmensart",
  unavailableTitle: "Preise sind derzeit nicht verfügbar",
  unavailableText: "Kontaktieren Sie uns für die aktuellen Tarife und Preise.",
  startHiring: "Jetzt einstellen",
  createCompanyAccount: "Unternehmenskonto erstellen",
  contactUs: "Kontaktieren Sie uns",
  goodToKnow: "Gut zu wissen",
  freeVacancies: (count: number) =>
    `Jeder Arbeitgeber veröffentlicht ${plural("de", count, { one: "seine erste Stelle", other: `seine ersten ${count} Stellen` })} kostenlos. Für weitere ist ein kostenpflichtiger Tarif nötig.`,
  pricesExcludeVat: "Alle Preise verstehen sich zzgl. MwSt.",
  paidPlanNotVerified: "Ein kostenpflichtiger Tarif macht eine Organisation nicht verifiziert und bringt ihre Stellen in den Suchergebnissen nicht nach oben.",
  partnerPlans:
    "Ein kostenpflichtiger Tarif macht einen Personalvermittler oder ein Zeitarbeitsunternehmen nicht verifiziert und bringt es in den Partnerverzeichnissen nicht nach oben. Die Tarife für Unternehmen umfassen eine kostenlose Testphase pro Rechtsträger, unabhängig von der Unternehmensart.",
  subscriptionTerms: (document: string) => `Die Bedingungen eines Abonnements stehen im Dokument <link>${document}</link>.`,
} satisfies Translation<typeof en>;
