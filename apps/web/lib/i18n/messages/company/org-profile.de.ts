import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-profile";

export default {
  title: "Unternehmensprofil",
  descriptionPartner: "Arbeitgeber sehen in Ihrem Profil den Anzeigenamen, die Website und die Beschreibung. Der eingetragene Firmenname wird nicht angezeigt.",
  descriptionEmployer:
    "Bewerber sehen bei Ihren Stellenangeboten den Anzeigenamen, das Land, die Branche und die Website. Der eingetragene Firmenname wird nicht angezeigt.",
  identifierFallback: "Kennung",
  noIdentifier: "Es ist noch keine Handelsregisternummer oder USt-IdNr. hinterlegt.",
  sections: {
    logo: "Unternehmenslogo",
    details: "Unternehmensdaten",
    companyPage: "Unternehmensseite",
    identifier: "Unternehmenskennung",
  },
  listedNotice: (name: string) =>
    `Eine Änderung des eingetragenen Firmennamens oder der Unternehmenskennung schickt ${name} zurück in die Prüfung; das Unternehmen bleibt gelistet, bis unser Team entschieden hat. Anzeigename, Website und Beschreibung ändern sich sofort.`,
  profileSections: "Profilabschnitte",
  onThisPage: "Auf dieser Seite",
  onlyNumber: "Nur die Anzahl wird angezeigt: Niemand sieht, wer Ihrem Unternehmen folgt.",
  identifierLocked: "Sie kann nicht mehr geändert werden, sobald für das Unternehmen eine Zahlung begonnen wurde.",
  youCorrectHere: "Sie korrigieren sie hier.",
  ownerCorrectsHere: "Der Inhaber korrigiert sie auf dieser Seite.",
  youRecordOnBilling: "Sie hinterlegen oder korrigieren sie auf der Abrechnungsseite.",
  ownerRecordsOnBilling: "Der Inhaber hinterlegt oder korrigiert sie auf der Abrechnungsseite.",
  goToBilling: "Zur Abrechnung",
} satisfies Translation<typeof en>;
