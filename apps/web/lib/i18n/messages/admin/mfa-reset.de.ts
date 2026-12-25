import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./mfa-reset";

export default {
  title: "MFA zurücksetzen",
  sectionTitle: "Bestätigung in zwei Schritten zurücksetzen",
  sectionDescription:
    "Erst nachdem Sie die Identität der Person geprüft haben. Ihr Authenticator wird entfernt, sie wird auf allen Geräten abgemeldet und per E-Mail informiert und richtet die Bestätigung bei der nächsten Anmeldung neu ein.",
  failure: "Die Bestätigung in zwei Schritten wurde nicht zurückgesetzt",
  done: "Das Zurücksetzen ist eingeplant. Die Person wird abgemeldet und per E-Mail informiert.",
  userId: "Nutzer-ID",
  identityChecked: "Ich habe die Identität dieser Person geprüft",
  submit: "Bestätigung in zwei Schritten zurücksetzen",
  ownAccount: "Sie können Ihre eigene Bestätigung in zwei Schritten nicht zurücksetzen.",
  noUser: "Kein Konto hat diese Nutzer-ID",
} satisfies Translation<typeof en>;
