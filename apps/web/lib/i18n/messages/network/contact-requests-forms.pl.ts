import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-forms";

export default {
  cancel: "Anuluj",
  answer: {
    accept: "Zaakceptuj",
    acceptLabel: (organization: string) => `Zaakceptuj prośbę o kontakt od firmy ${organization}`,
    decline: "Odrzuć",
    declineLabel: (organization: string) => `Odrzuć prośbę o kontakt od firmy ${organization}`,
    declineTitle: (organization: string) => `Odrzucić prośbę od firmy ${organization}?`,
    declineBody: (organization: string) =>
      `Firma ${organization} zobaczy, że prośba została odrzucona, bez podania powodu, i przez 90 dni nie będzie mogła się z tobą ponownie skontaktować. Nie udostępnimy żadnych informacji o tobie.`,
    declineRequest: "Odrzuć prośbę",
    notAccepted: "Nie zaakceptowano prośby",
    notDeclined: "Nie odrzucono prośby",
    accepted: (organization: string) => `Zaakceptowano prośbę od firmy ${organization}`,
    declined: "Odrzucono prośbę",
  },
  send: {
    button: "Wyślij prośbę o kontakt",
    buttonLabel: (card: string) => `Wyślij prośbę o kontakt: ${card}`,
    title: "Prośba o kontakt",
    failure: "Nie wysłano prośby o kontakt",
    sentTitle: "Wysłano prośbę o kontakt",
    sentFull: "Pracownik zdecyduje, czy ją zaakceptować.",
    sentCard: "Pracownik zdecyduje, czy udostępnić ci swoje imię i nazwisko.",
    introFull: "Pracownik zobaczy nazwę twojej organizacji i twoją wiadomość. Jeśli zaakceptuje, rozpocznie się z nim rozmowa.",
    introCard:
      "Pracownik zobaczy nazwę twojej organizacji i twoją wiadomość. Jego imię i nazwisko zobaczysz tylko wtedy, gdy zaakceptuje, a dokumenty tylko wtedy, gdy później zaaplikuje lub je udostępni.",
    message: "Wiadomość do pracownika",
    vacancy: "Zaproś do aplikowania na ofertę pracy (opcjonalnie)",
    noVacancy: "Bez oferty pracy",
    submit: "Wyślij prośbę",
  },
  withdraw: {
    button: "Wycofaj prośbę",
    buttonLabel: (card: string) => `Wycofaj prośbę o kontakt: ${card}`,
    title: "Wycofać prośbę o kontakt?",
    failure: "Nie wycofano prośby",
    withdrawn: "Wycofano prośbę o kontakt",
  },
  validation: {
    messageRequired: "Napisz krótką wiadomość do pracownika.",
    messageTooLong: (max: number) =>
      `Wiadomość może mieć najwyżej ${formatCount(max, "pl")} ${plural("pl", max, { one: "znak", few: "znaki", many: "znaków", other: "znaku" })}.`,
    noControlCharacters: "Usuń znaki specjalne.",
  },
  loadErrors: {
    worker: "Nie udało się wczytać twoich próśb o kontakt",
    organization: "Nie udało się wczytać próśb o kontakt",
  },
} satisfies Translation<typeof en>;
