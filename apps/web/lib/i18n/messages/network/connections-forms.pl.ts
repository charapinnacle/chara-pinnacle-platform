import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-forms";

export default {
  cancel: "Anuluj",
  messageOptional: "Wiadomość (opcjonalnie)",
  invite: {
    button: "Zaproś do pracy",
    buttonLabel: (worker: string) => `Zaproś do pracy: ${worker}`,
    title: "Zaproszenie do aplikowania na ofertę pracy",
    failure: "Nie wysłano zaproszenia",
    sentTitle: "Wysłano zaproszenie",
    sentDescription: "Pracownik może aplikować z poziomu rozmowy.",
    intro: "Pracownik zobaczy ofertę pracy z przyciskiem do aplikowania. Aplikowanie wygląda jak przy każdej ofercie: pracownik sam wybiera, czym się podzieli.",
    vacancy: "Oferta pracy",
    vacancyPlaceholder: "Wybierz otwartą ofertę pracy",
    submit: "Wyślij zaproszenie",
  },
  inquiry: {
    button: "Wyślij zapytanie",
    to: (partner: string) => ` do firmy ${partner}`,
    title: (partner: string) => `Zapytanie do firmy ${partner}`,
    failure: "Nie wysłano zapytania",
    sentTitle: "Wysłano zapytanie",
    sentDescription: (partner: string) => `Firma ${partner} może odpowiedzieć w rozmowie.`,
    openConversation: (partner: string) => `Otwórz rozmowę z firmą ${partner}`,
    intro: (partner: string, sender: string) =>
      `Firma ${partner} zobaczy nazwę „${sender}” i twoje zapytanie, a odpowie w rozmowie. Zapytanie liczy się jako jedna wiadomość w twoim planie.`,
    yourInquiry: "Twoje zapytanie",
    submit: "Wyślij zapytanie",
  },
  workforce: {
    button: "Poproś o pracowników",
    from: (partner: string) => ` z firmy ${partner}`,
    title: (partner: string) => `Prośba o pracowników do firmy ${partner}`,
    failure: "Nie wysłano prośby o pracowników",
    sentTitle: "Wysłano prośbę o pracowników",
    sentDescription: "Utworzono wersję roboczą zapotrzebowania. Uzupełnij ją i opublikuj, aby partner mógł złożyć odpowiedź.",
    intro: (partner: string) =>
      `Firma ${partner} zostanie zaproszona do prywatnej wersji roboczej zapotrzebowania z tymi danymi i zobaczy nazwę twojej organizacji. Może pisać w rozmowie, a odpowiedź złoży po opublikowaniu zapotrzebowania.`,
    occupation: "Zawód",
    occupationPlaceholder: "Wybierz zawód",
    noOccupation: "Brak pasującego zawodu",
    quantity: "Liczba pracowników",
    destination: "Kraj pracy",
    destinationPlaceholder: "Wybierz kraj",
    noCountry: "Brak pasującego kraju",
    city: "Miasto lub region",
    cityPlaceholder: "Wpisz miasto lub region",
    noSuggestion: "Brak podpowiedzi",
    startDate: "Data rozpoczęcia",
    submit: "Wyślij prośbę",
  },
} satisfies Translation<typeof en>;
