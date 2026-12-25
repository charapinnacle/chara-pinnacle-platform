import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./mfa-reset";

export default {
  title: "Reset MFA",
  sectionTitle: "Zresetuj weryfikację dwuetapową",
  sectionDescription:
    "Tylko po sprawdzeniu tożsamości osoby. Jej aplikacja uwierzytelniająca zostanie usunięta, osoba zostanie wylogowana na wszystkich urządzeniach i powiadomiona e-mailem, a przy następnym logowaniu skonfiguruje weryfikację ponownie.",
  failure: "Weryfikacja dwuetapowa nie została zresetowana",
  done: "Reset został zaplanowany. Osoba zostanie wylogowana i powiadomiona e-mailem.",
  userId: "Identyfikator użytkownika",
  identityChecked: "Tożsamość tej osoby została przeze mnie zweryfikowana",
  submit: "Zresetuj weryfikację dwuetapową",
  ownAccount: "Nie możesz zresetować własnej weryfikacji dwuetapowej.",
  noUser: "Żadne konto nie ma tego identyfikatora użytkownika",
} satisfies Translation<typeof en>;
