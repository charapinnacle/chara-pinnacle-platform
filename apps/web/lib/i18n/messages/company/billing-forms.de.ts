import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-forms";

export default {
  oneTrialRule: "Pro juristischer Person wird eine kostenlose Testphase gewährt.",
  loadError: "Die Abrechnungsdaten konnten nicht geladen werden",
  manageBilling: "Abrechnung verwalten",
  couldNotOpenBilling: "Die Abrechnung konnte nicht geöffnet werden",
  openingBilling: "Abrechnung wird geöffnet...",
  checkout: {
    couldNotStart: "Der Bezahlvorgang konnte nicht gestartet werden",
    billingCountry: "Rechnungsland",
    chooseCountry: "Land auswählen",
    vatId: "USt-IdNr.",
    vatIdHint: "Zum Beispiel DE123456789. Geben Sie sie, die Registernummer oder beides ein.",
    registrationNumber: "Handelsregisternummer",
    continuing: "Zahlung wird vorbereitet...",
    continue: "Weiter zur Zahlung",
  },
  legalEntity: {
    couldNotSave: "Die Kennung konnte nicht gespeichert werden",
    saved: "Kennung gespeichert",
    identifier: "Handelsregisternummer oder USt-IdNr.",
    kind: "Art der Kennung",
    chooseKind: "Art auswählen",
    saving: "Wird gespeichert...",
    save: "Kennung speichern",
  },
  errors: {
    missingIdentifier: "Geben Sie eine USt-IdNr. oder eine Handelsregisternummer ein.",
    badVatId:
      "Geben Sie 2 Buchstaben gefolgt von 6 bis 12 Buchstaben oder Ziffern ein; Leerzeichen, Punkte, Bindestriche und Schrägstriche werden ignoriert.",
    badRegistrationNumber: "Geben Sie 4 bis 32 Buchstaben oder Ziffern ein; Leerzeichen, Punkte, Bindestriche und Schrägstriche werden ignoriert.",
    chooseBillingCountry: "Wählen Sie das Rechnungsland.",
    acceptTerms: "Akzeptieren Sie die Abonnement- und Abrechnungsbedingungen, um fortzufahren.",
    chooseIdentifierKind: "Wählen Sie die Art der Kennung.",
  },
} satisfies Translation<typeof en>;
