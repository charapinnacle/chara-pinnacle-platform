import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseKind: "Wählen Sie Arbeitskraft oder Arbeitgeber.",
  chooseAccountType: "Wählen Sie Ihre Kontoart.",
  enterPassword: "Geben Sie ein Passwort ein.",
  passwordTooShort: (min: number) => `Das Passwort muss mindestens ${min} Zeichen lang sein.`,
  passwordTooLong: "Das Passwort ist zu lang: Verwenden Sie höchstens 72 Zeichen.",
  enterYourPassword: "Geben Sie Ihr Passwort ein.",
  invalidCredentials: "E-Mail-Adresse oder Passwort ist falsch.",
  unconfirmed: "Bestätigen Sie Ihre E-Mail-Adresse, bevor Sie sich anmelden.",
  enterCode: "Geben Sie den 6-stelligen Code aus Ihrer Authenticator-App ein.",
  wrongCode: "Der Code ist falsch oder abgelaufen. Versuchen Sie es erneut.",
  wrongResetCode: "Der Code ist falsch oder abgelaufen.",
  tooManyFactors: "Sie können höchstens zwei Authenticator-Geräte registrieren.",
  aal2Required: "Geben Sie zuerst einen Code aus Ihrer Authenticator-App ein und ändern Sie dann Ihre Geräte.",
  nameTaken: "Diesen Namen verwenden Sie bereits für ein anderes Gerät.",
  enterDeviceName: "Geben Sie einen Namen für dieses Gerät ein.",
  deviceNameTooLong: "Der Name darf höchstens 32 Zeichen lang sein.",
  firstFactorName: "Authenticator",
  backupFactorName: "Ersatzgerät",
  enrolmentGone: "Diese Einrichtung ist nicht mehr gültig. Laden Sie die Seite neu, um von vorn zu beginnen.",
  breachedPassword: "Dieses Passwort ist in einem Datenleck aufgetaucht. Wählen Sie ein anderes.",
  weakPassword: "Wählen Sie ein stärkeres Passwort.",
  samePassword: "Wählen Sie ein anderes Passwort als Ihr aktuelles.",
  otherSessionsKept:
    "Ihr Passwort wurde geändert, aber Ihre anderen Geräte konnten nicht abgemeldet werden. Fordern Sie einen neuen Link zum Zurücksetzen an und ändern Sie es erneut, um sie abzumelden.",
  emailNotSent: "Die Bestätigungs-E-Mail konnte nicht gesendet werden. Ihr Konto wurde nicht erstellt. Versuchen Sie es in einigen Minuten erneut.",
} satisfies Translation<typeof en>;
