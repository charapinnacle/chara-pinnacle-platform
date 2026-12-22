import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-page";

export default {
  checkoutTitle: "Tarif bestätigen",
  checkout: "Bezahlung",
  beforeYouContinue: "Bevor Sie fortfahren",
  cardOnProvider: `Sie geben Ihre Karte auf der Seite unseres Zahlungsanbieters ein. ${BRAND_NAME} sieht und speichert Ihre Kartendaten nie.`,
  changingPlanSoon: "Die Online-Änderung Ihres Tarifs ist möglich, sobald Zahlungen eingerichtet sind.",
  subscribingSoon: "Unten können Sie die Tarife vergleichen. Ein Online-Abonnement ist möglich, sobald Zahlungen eingerichtet sind.",
  contactToStart: "Um jetzt zu starten, <link>kontaktieren Sie uns</link>.",
  identifier: {
    heading: "Unternehmenskennung",
    fallbackKind: "Kennung",
    recorded: (kind: string, identifier: string) => `${kind}: <id>${identifier}</id>.`,
    decides: "Sie entscheidet, ob Ihr Unternehmen eine kostenlose Testphase erhalten kann. Sie wurde mit Ihren Unternehmensdaten erfasst.",
    locked: "Sie kann nicht mehr geändert werden, sobald für das Unternehmen eine Zahlung begonnen wurde.",
    correctOnProfile: "<link>Korrigieren Sie sie im Unternehmensprofil</link>.",
    recordedEditable: (kind: string, identifier: string) => `Erfasst: ${kind} <id>${identifier}</id>.`,
    explain:
      "Die Kennung Ihres Unternehmens entscheidet, ob es eine kostenlose Testphase erhalten kann. Erfassen Sie sie hier oder geben Sie sie bei der Wahl eines Tarifs ein.",
  },
  summary: {
    heading: "Aktueller Tarif",
    plan: "Tarif",
    status: "Status",
    noActivePlan: "Kein aktiver Tarif",
    freePlan: "Kostenloser Tarif",
    noSubscription: "Kein Abonnement",
    freePlanPartner: "Kostenloser Tarif. Ihr Unternehmensprofil bleibt unverändert, und nichts, was Sie eingegeben haben, wird gelöscht.",
    freePlanEmployer: "Kostenloser Tarif mit Lesezugriff auf frühere Bewerber.",
  },
  choices: {
    heading: "Tarif wählen",
    firstPaymentAtOnce: "Erste Zahlung sofort",
    firstPaymentOn: (date: string) => `Erste Zahlung am ${date}`,
    freeMonthRan: (date: string) =>
      `Ihr kostenloser erster Monat lief bis ${date}, und es wurde keine Zahlung eingezogen. Wählen Sie einen Tarif, um fortzufahren.`,
    freeMonthUntil: (date: string) =>
      `Ihr erster Monat ist bis ${date} kostenlos, und es wurde keine Zahlung eingezogen. Wählen Sie einen Tarif, um danach fortzufahren.`,
    noSubscription: "Sie haben kein aktives Abonnement, und es wurde keine Zahlung eingezogen.",
    chooseThisPlan: "Diesen Tarif wählen",
    startTrial: (days: number) => `${days}-tägige kostenlose Testphase starten`,
    subscribe: "Abonnieren",
    noFreeTrial: "Keine kostenlose Testphase",
    chooseNamed: (plan: string) => `Tarif ${plan} wählen`,
    startTrialOf: (days: number, plan: string) => `${days}-tägige kostenlose Testphase für ${plan} starten`,
    subscribeTo: (plan: string) => `${plan} abonnieren`,
  },
  actions: {
    heading: "Tarif, Steuerdaten und Rechnungen",
    provider: `Sie verwalten diese auf der Seite unseres Zahlungsanbieters. ${BRAND_NAME} sieht und speichert Ihre Kartendaten nie.`,
    changeTaxDetails: "Steuerdaten ändern",
    viewInvoices: "Rechnungen ansehen",
  },
  usage: {
    heading: "Nutzung",
    notIncluded: "Nicht in Ihrem Tarif enthalten",
    limitReached: "Limit erreicht",
    overLimit: "Über dem Limit",
    upgrade: "Tarif upgraden",
    upgradeNamed: (name: string) => `Tarif upgraden (${name})`,
    overLimitNotEnforced: "Das ist mehr, als Ihr Tarif umfasst. Derzeit wird nichts blockiert.",
    overLimitKept: {
      active_jobs: "Bestehende Stellen bleiben offen. Weitere können erst geöffnet werden, wenn die Nutzung unter dem Limit liegt.",
      members: "Bestehende Mitglieder bleiben. Weitere können erst eingeladen werden, wenn die Nutzung unter dem Limit liegt.",
      markets: "Die bedienten Länder bleiben in Ihrem Profil. Weitere können erst hinzugefügt werden, wenn die Nutzung unter dem Limit liegt.",
      listed_occupations:
        "Die gelisteten Berufe bleiben in Ihrem Profil. Weitere können erst hinzugefügt werden, wenn die Nutzung unter dem Limit liegt.",
      workforce_listings: "Ihre Angebote bleiben bestehen. Weitere können erst hinzugefügt werden, wenn die Nutzung unter dem Limit liegt.",
      active_requirements:
        "Offene Bedarfe bleiben offen. Weitere können erst veröffentlicht oder wieder geöffnet werden, wenn die Nutzung unter dem Limit liegt.",
    },
  },
  pastDue: {
    paymentFailedOn: (date: string) => `Die Zahlung ist am <time>${date}</time> fehlgeschlagen.`,
    graceEnded: "Die Nachfrist ist abgelaufen. Aktualisieren Sie jetzt Ihre Zahlungsmethode.",
    updateBefore: (date: string) => `Aktualisieren Sie Ihre Zahlungsmethode vor dem <time>${date}</time>, um Ihren Tarif zu behalten.`,
    updatePaymentMethod: "Zahlungsmethode aktualisieren",
  },
} satisfies Translation<typeof en>;
