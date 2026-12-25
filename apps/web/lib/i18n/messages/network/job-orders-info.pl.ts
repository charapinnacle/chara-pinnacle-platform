import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-orders-info";

export default {
  title: "Zlecenia rekrutacyjne",
  lead: "Pracodawcy publikują swoje zapotrzebowania kadrowe jako zlecenia rekrutacyjne, na przykład „Niemcy, 100 spawaczy”, dla agencji rekrutacyjnych i agencji pracy tymczasowej, które mogą dostarczyć pracowników.",
  findHeading: "Znajdź zlecenia rekrutacyjne",
  jobOrdersFor: "Zlecenia rekrutacyjne: <name></name>",
  employerPublishes:
    "Twoja firma publikuje zlecenia rekrutacyjne ze swoich <link>zapotrzebowań kadrowych</link>: przy publikacji wybierz giełdę zleceń rekrutacyjnych.",
  forListed: "Zlecenia rekrutacyjne są przeznaczone dla agencji rekrutacyjnych i agencji pracy tymczasowej wpisanych do katalogów partnerów.",
  signInToSee:
    "Zaloguj się kontem swojej agencji rekrutacyjnej lub agencji pracy tymczasowej, aby zobaczyć zlecenia rekrutacyjne, albo zarejestruj swoją firmę.",
  signUpRecruitment: "Zarejestruj się jako agencja rekrutacyjna",
  signUpStaffing: "Zarejestruj się jako agencja pracy tymczasowej",
  whoSeesHeading: "Kto widzi zlecenie rekrutacyjne",
  whoSees:
    "Firmy wpisane do katalogów partnerów widzą każde otwarte zlecenie rekrutacyjne. Te z płatnym planem partnera, które obsługują jego kraj docelowy i wymieniają jeden z jego zawodów, widzą je w całości; pozostałe widzą tytuł, miejsce docelowe i liczbę pracowników oraz to, co dodać do profilu.",
  newestFirst: "Najnowsze zlecenia rekrutacyjne są na początku. Żadna firma nie płaci za to, by zobaczyć zlecenie wcześniej lub wyżej na liście.",
  nameHeading: "Nazwa pracodawcy",
  employerName: (notNamed: string) =>
    `Pracodawca decyduje, czy jego nazwa jest widoczna. W przeciwnym razie w zleceniu rekrutacyjnym widnieje „${notNamed}” wraz z branżą i miejscem docelowym, dopóki pracodawca nie zaprosi firmy lub nie umieści jej odpowiedzi na krótkiej liście.`,
  emailHeading: "Nowe zlecenia rekrutacyjne e-mailem",
  emailText: (setting: string) =>
    `Właściciele i administratorzy wpisanej firmy mogą włączyć „${setting}” w ustawieniach powiadomień: jeden e-mail o każdym nowym zleceniu, które ich firma widzi w całości, do dziennego limitu.`,
} satisfies Translation<typeof en>;
