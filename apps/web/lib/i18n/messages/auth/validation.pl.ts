import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseKind: "Wybierz: pracownik czy pracodawca.",
  chooseAccountType: "Wybierz typ konta.",
  enterPassword: "Podaj hasło.",
  passwordTooShort: (min: number) => `Hasło musi mieć co najmniej ${min} znaków.`,
  passwordTooLong: "Hasło jest za długie: użyj najwyżej 72 znaków.",
  enterYourPassword: "Podaj swoje hasło.",
  invalidCredentials: "Nieprawidłowy adres e-mail lub hasło.",
  unconfirmed: "Potwierdź adres e-mail, zanim się zalogujesz.",
  enterCode: "Podaj 6-cyfrowy kod z aplikacji uwierzytelniającej.",
  wrongCode: "Kod jest nieprawidłowy lub wygasł. Spróbuj ponownie.",
  wrongResetCode: "Kod jest nieprawidłowy lub wygasł.",
  tooManyFactors: "Możesz zarejestrować najwyżej dwa urządzenia uwierzytelniające.",
  aal2Required: "Najpierw podaj kod z aplikacji uwierzytelniającej, a potem zmień urządzenia.",
  nameTaken: "Ta nazwa jest już używana dla innego urządzenia.",
  enterDeviceName: "Podaj nazwę tego urządzenia.",
  deviceNameTooLong: "Nazwa może mieć najwyżej 32 znaki.",
  firstFactorName: "Uwierzytelniacz",
  backupFactorName: "Zapasowe",
  enrolmentGone: "Ta konfiguracja jest już nieaktualna. Odśwież stronę, aby zacząć od nowa.",
  breachedPassword: "To hasło pojawiło się w wycieku danych. Wybierz inne.",
  weakPassword: "Wybierz silniejsze hasło.",
  samePassword: "Wybierz hasło inne niż obecne.",
  otherSessionsKept:
    "Hasło zostało zmienione, ale nie udało się wylogować Twoich innych urządzeń. Poproś o nowy link do resetu i zmień hasło jeszcze raz, aby je wylogować.",
  emailNotSent: "Nie udało się wysłać wiadomości z potwierdzeniem. Konto nie zostało założone. Spróbuj ponownie za kilka minut.",
} satisfies Translation<typeof en>;
