import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-actions";

export default {
  reasons: {
    organization_suspended: "Diese Organisation ist gesperrt und kann daher kein Abonnement abschließen.",
    unknown_plan: "Dieser Tarif kann nicht online gebucht werden.",
    plan_not_sold: "Dieser Tarif kann nicht online gebucht werden.",
    plan_not_for_org_type: "Dieser Tarif ist für eine andere Art von Unternehmen. Wählen Sie einen der Tarife auf Ihrer Abrechnungsseite.",
    terms_not_published: "Die Abonnement- und Abrechnungsbedingungen sind noch nicht verfügbar. Versuchen Sie es später erneut.",
    terms_version_mismatch:
      "Die Abonnement- und Abrechnungsbedingungen haben sich geändert. Laden Sie diese Seite neu, um die aktuelle Fassung zu lesen.",
    trial_changed:
      "Die kostenlose Testphase, die für Ihr Unternehmen gilt, hat sich geändert. Lesen Sie die aktualisierten Bedingungen oben, akzeptieren Sie sie erneut und fahren Sie fort.",
    already_subscribed: "Ihre Organisation hat bereits ein Abonnement. Ändern Sie es über „Abrechnung verwalten“.",
    no_customer: "Es gibt noch kein Abrechnungskonto, das verwaltet werden kann.",
    portal_not_configured:
      "Die Online-Verwaltung der Abrechnung ist für Ihre Art von Unternehmen noch nicht verfügbar. Kontaktieren Sie uns, um Ihren Tarif zu ändern oder zu kündigen.",
  },
  chooseBillingCountry: "Wählen Sie das Rechnungsland.",
  checkVatId: "Prüfen Sie die USt-IdNr.",
  checkRegistrationNumber: "Prüfen Sie die Handelsregisternummer.",
  identifierRequired: "Geben Sie eine USt-IdNr. oder eine Handelsregisternummer ein.",
  identifierLocked: "Die Kennung kann nicht mehr geändert werden, sobald für das Unternehmen eine Zahlung begonnen wurde.",
  identifierSuspended: "Diese Organisation ist gesperrt, daher kann ihre Kennung nicht geändert werden.",
  checkIdentifier: "Prüfen Sie die Kennung.",
  identifierNotSaved: "Die Kennung konnte nicht gespeichert werden. Versuchen Sie es erneut.",
  billingFailure: "Der Bezahlvorgang konnte nicht gestartet werden. Es wurde nichts berechnet. Versuchen Sie es erneut.",
  paymentsUnavailable: "Online-Zahlung ist noch nicht verfügbar.",
} satisfies Translation<typeof en>;
