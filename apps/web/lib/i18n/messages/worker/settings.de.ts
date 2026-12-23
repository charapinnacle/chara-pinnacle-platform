import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings";

export default {
  description: "Ihr Konto, wie Sie sich anmelden, welche E-Mails Sie erhalten und Ihre Daten.",
  name: "Name",
  notSetYet: "Noch nicht festgelegt",
  nameDescription: "Wird in Ihrem Kontomenü und Ihrem Team angezeigt.",
  emailAddress: "E-Mail-Adresse",
  languageDescription: "Die Sprache der Seiten in diesem Browser.",
  none: "Keine",
  security: "Anmeldung und Sicherheit",
  password: "Passwort",
  passwordDescription: "Wir senden Ihnen per E-Mail einen Link, um ein neues Passwort festzulegen.",
  changePassword: "Passwort ändern",
  twoStep: "Bestätigung in zwei Schritten",
  twoStepOn: (count: number, date: string) =>
    `Aktiviert · ${plural("de", count, { one: `${count} Gerät`, other: `${count} Geräte` })}, das erste hinzugefügt am ${date}`,
  twoStepOff: "Deaktiviert. Inhaber, Administratoren und Mitarbeitende benötigen sie; alle können sie aktivieren.",
  manage: "Verwalten",
  turnOn: "Aktivieren",
  notifications: "Benachrichtigungen",
  emails: "E-Mails",
  emailsDescription: "Wählen Sie, welche Benachrichtigungen Sie auch per E-Mail erhalten. Jede Benachrichtigung wird in der App angezeigt.",
  manageEmails: "E-Mails verwalten",
  yourData: "Ihre Daten",
  downloadMyData: "Meine Daten herunterladen",
  downloadDescription: "Eine Kopie der personenbezogenen Daten, die wir über Sie speichern.",
  requestCopy: "Kopie anfordern",
  deleteAccount: "Konto löschen",
  deleteDescription: "Bitten Sie uns, Ihr Profil und Ihre Dokumente zu löschen. Sie haben Zeit, es sich anders zu überlegen.",
} satisfies Translation<typeof en>;
