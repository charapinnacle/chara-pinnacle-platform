import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-forms";

export default {
  couldNotCreate: "Das Unternehmen konnte nicht angelegt werden",
  created: "Ihr Unternehmen wurde angelegt.",
  similarName: `Auf ${BRAND_NAME} gibt es bereits eine Organisation mit einem ähnlichen Namen.`,
  continue: "Weiter",
  legalName: "Eingetragener Firmenname",
  displayName: "Anzeigename (optional)",
  displayNameForPartners: "Der Name, den Arbeitgeber und andere Unternehmen sehen. Standardmäßig der eingetragene Name.",
  displayNameForCandidates: "Der Name, den Bewerber sehen. Standardmäßig der eingetragene Name.",
  displayNameOnProfile: "Der Name, den Arbeitgeber in Ihrem Profil sehen. Standardmäßig der eingetragene Name.",
  displayNameOnVacancies: "Der Name, den Bewerber in Ihren Stellen sehen. Standardmäßig der eingetragene Name.",
  countryBased: "Land des Firmensitzes",
  country: "Land",
  chooseCountry: "Land wählen",
  industry: "Branche",
  chooseIndustry: "Branche wählen",
  industryNoMatch: "Kein Treffer. Geben Sie „Sonstige“ ein, um Ihre eigene Branche zu nennen.",
  yourIndustry: "Ihre Branche",
  yourIndustryHint: "In wenigen Worten, zum Beispiel Drohneninspektion. Damit erweitern wir die Liste.",
  website: "Website (optional)",
  about: "Über Ihr Unternehmen",
  aboutOptional: "Über Ihr Unternehmen (optional)",
  aboutForOnboarding: (min: number, count: string) =>
    `Mindestens ${min} Zeichen: was Sie tun und für wen. Nur Text; Zeilenumbrüche bleiben erhalten. ${count}.`,
  aboutForEmployers: (min: number, count: string) =>
    `Mindestens ${min} Zeichen, für Arbeitgeber in Ihrem Profil sichtbar. Zeilenumbrüche bleiben erhalten. ${count}.`,
  aboutForCandidates: (count: string) => `Nur Text, für Bewerber in Ihren Stellen sichtbar. Zeilenumbrüche bleiben erhalten. ${count}.`,
  identifierPartner: "Handelsregisternummer, USt-IdNr. oder andere Kennung",
  identifierEmployer: "Handelsregisternummer oder USt-IdNr. (optional, bis Sie einen Tarif wählen)",
  identifierHelp:
    "Damit erhält jedes Unternehmen genau eine kostenlose Testphase. 4 bis 32 Buchstaben und Ziffern, zum Beispiel DE123456789 (USt-IdNr.) oder HRB12345 (Handelsregister); Leerzeichen, Punkte, Bindestriche und Schrägstriche werden ignoriert.",
  partnerIdentifierHelp:
    "Unser Team prüft sie, bevor Ihr Unternehmen gelistet wird. 4 bis 32 Buchstaben und Ziffern, zum Beispiel DE123456789 (USt-IdNr.) oder HRB12345 (Handelsregister); Leerzeichen, Punkte, Bindestriche und Schrägstriche werden ignoriert.",
  identifierKind: "Art der Kennung",
  chooseType: "Art wählen",
  companyDetails: "Unternehmensdaten",
  companyType: (type: string) =>
    `Unternehmensart: <strong>${type}</strong>. Sie haben sie bei der Registrierung gewählt; nur unser Team kann sie korrigieren.`,
  registration: "Registrierung",
  company: "Unternehmen",
  creating: "Unternehmen wird angelegt...",
  couldNotSave: "Das Unternehmensprofil konnte nicht gespeichert werden",
  legalNameLocked: "Er kann nicht mehr geändert werden, sobald für das Unternehmen eine Zahlung begonnen wurde.",
  legalNameOpen: "Er kann geändert werden, bis für das Unternehmen eine Zahlung begonnen wird.",
  city: "Ort (optional)",
  cityHint: "Wählen Sie zuerst das Land: Ort schlägt dann dessen Orte vor und übernimmt jeden Ort, den Sie eingeben.",
  typeCity: "Ort eingeben",
  noSuggestion: "Kein Vorschlag",
  saved: "Unternehmensprofil gespeichert",
  saving: "Wird gespeichert...",
  saveProfile: "Profil speichern",
} satisfies Translation<typeof en>;
