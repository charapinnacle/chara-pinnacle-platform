import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings";

export default {
  description: "Twoje konto, sposób logowania, otrzymywane e-maile i twoje dane.",
  name: "Imię i nazwisko",
  notSetYet: "Jeszcze nie ustawiono",
  nameDescription: "Widoczne w menu konta i dla twojego zespołu.",
  emailAddress: "Adres e-mail",
  languageDescription: "Język stron w tej przeglądarce.",
  none: "Brak",
  security: "Logowanie i bezpieczeństwo",
  password: "Hasło",
  passwordDescription: "Wyślemy ci e-mail z linkiem do ustawienia nowego hasła.",
  changePassword: "Zmień hasło",
  twoStep: "Weryfikacja dwuetapowa",
  twoStepOn: (count: number, date: string) =>
    `Włączona · ${count} ${plural("pl", count, { one: "urządzenie", few: "urządzenia", many: "urządzeń", other: "urządzenia" })}, pierwsze dodane ${date}`,
  twoStepOff: "Wyłączona. Wymagana dla właścicieli, administratorów i personelu; każdy może ją włączyć.",
  manage: "Zarządzaj",
  turnOn: "Włącz",
  notifications: "Powiadomienia",
  emails: "E-maile",
  emailsDescription: "Wybierz, które powiadomienia mają docierać do ciebie także e-mailem. Wszystkie powiadomienia są widoczne w aplikacji.",
  manageEmails: "Zarządzaj e-mailami",
  yourData: "Twoje dane",
  downloadMyData: "Pobierz moje dane",
  downloadDescription: "Kopia danych osobowych, które o tobie przechowujemy.",
  requestCopy: "Poproś o kopię",
  deleteAccount: "Usuń konto",
  deleteDescription: "Poproś nas o usunięcie twojego profilu i dokumentów. Będziesz mieć czas, aby zmienić zdanie.",
} satisfies Translation<typeof en>;
