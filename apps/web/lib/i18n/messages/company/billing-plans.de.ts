import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-plans";

export default {
  statuses: { trialing: "Testphase", active: "Aktiv", past_due: "Zahlung überfällig", canceled: "Gekündigt", paused: "Pausiert" },
  intervals: {
    month: { per: "pro Monat", every: "monatlich", fromTo: "von Monat zu Monat" },
    year: { per: "pro Jahr", every: "jährlich", fromTo: "von Jahr zu Jahr" },
  },
  pricePer: (price: string, per: string) => `${price} ${per}`,
  priceLine: (pricePer: string) => `${pricePer}, zzgl. MwSt.`,
  shortPriceLine: (pricePer: string) => `${pricePer} zzgl. MwSt.`,
  days: (count: number) => `${count} ${plural("de", count, { one: "Tag", other: "Tage" })}`,
  freeTrial: (days: number) => `${days}-tägige kostenlose Testphase`,
  upgradeTo: (plan: string) => `Upgrade auf ${plan}`,
  downgradeTo: (plan: string) => `Downgrade auf ${plan}`,
  facts: {
    freeMonthUntil: (date: string) => `Kostenloser Monat bis ${date}`,
    freeMonthNoCharge: "Es wird keine Karte benötigt und nichts berechnet. Wählen Sie einen Tarif, um nach diesem Datum fortzufahren.",
    trialEnds: (date: string) => `Testphase endet am ${date}`,
    paymentFailed: (date: string) => `Zahlung fehlgeschlagen am ${date}`,
    graceEnds: (date: string) => `Nachfrist endet am ${date}`,
    paused: "Pausiert: Bis zur Fortsetzung des Abonnements gilt der kostenlose Tarif",
    ends: (date: string) => `Endet am ${date}`,
    firstPayment: (price: string, date: string) => `Erste Zahlung von ${price} zzgl. MwSt. am ${date}`,
    nextInvoice: (date: string) => `Nächste Rechnung am ${date}`,
  },
  noCardTrial:
    "Ein neues Unternehmen erhält den ersten Monat im kleinsten Tarif kostenlos und ohne Karte. Es wird nichts berechnet, solange Sie keinen Tarif wählen.",
  trialConversion: (plan: string) =>
    `Wenn die Testphase endet, wird Ihr Abonnement in den kostenpflichtigen Tarif ${plan} umgewandelt und Ihre Zahlungsmethode automatisch belastet.`,
  disclosures: {
    trialPeriod: "Testphase",
    freeMonthLeft: (days: number) =>
      `Von Ihrem kostenlosen ersten Monat ${plural("de", days, { one: "ist", other: "sind" })} noch ${days} ${plural("de", days, { one: "Tag", other: "Tage" })} übrig. Bis zu seinem Ende wird nichts berechnet.`,
    trialFree: (days: number) => `${days} ${plural("de", days, { one: "Tag", other: "Tage" })} kostenlos, ab der Bestätigung Ihrer Zahlungsdaten.`,
    noTrial:
      "Es gibt keine kostenlose Testphase: Für dieses Unternehmen wurde bereits eine kostenlose Testphase genutzt, daher ist die erste Zahlung sofort fällig.",
    priceAfterTrial: "Preis nach der Testphase",
    price: "Preis",
    priceText: (priceLine: string) => `${priceLine}.`,
    billingFrequency: "Abrechnungszeitraum",
    billedEvery: (every: string) => `Abrechnung ${every}.`,
    automaticConversion: "Automatische Umwandlung",
    startsAsPaid: (plan: string, every: string) =>
      `Ihr Abonnement beginnt als kostenpflichtiger Tarif ${plan} und verlängert sich automatisch ${every}.`,
    howToCancel: "So kündigen Sie",
    cancelBeforeTrialEnds:
      "Öffnen Sie auf der Abrechnungsseite „Abrechnung verwalten“ und kündigen Sie vor dem Ende der Testphase, dann wird Ihnen nichts berechnet.",
    cancelAnyTime: "Öffnen Sie auf der Abrechnungsseite „Abrechnung verwalten“, um jederzeit zu kündigen.",
    noCommitment: "Keine langfristige Bindung",
    noCommitmentText: (fromTo: string) =>
      `Zum Start wird eine Karte benötigt. Es gibt keine langfristige Bindung: Das Abonnement läuft ${fromTo}, bis Sie kündigen.`,
  },
} satisfies Translation<typeof en>;
