import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applications";

export default {
  list: {
    title: "Moje aplikacje",
    description: "Twoje aplikacje na oferty pracy, od najnowszej zmiany.",
    emptyTitle: "Nie masz jeszcze żadnych aplikacji",
    emptyDescription: "Wysłane aplikacje pojawią się tutaj wraz z etapem.",
    findVacancies: "Znajdź oferty pracy",
    noMoreOnPage: "Na tej stronie nie ma więcej aplikacji",
    backToFirstPage: "Wróć do pierwszej strony",
    noneInStage: "Brak aplikacji na tym etapie",
    clearFilter: "Wyczyść filtr",
    appliedOn: (date: string) => `Wysłano <time>${date}</time>`,
    lastUpdate: (date: string) => `Ostatnia zmiana <time>${date}</time>`,
    pagination: "Paginacja",
    previousPage: "Poprzednia strona",
    page: (page: number) => `Strona ${page}`,
    nextPage: "Następna strona",
  },
  detail: {
    title: "Aplikacja",
    alreadyApplied: "Na tę ofertę masz już wysłaną aplikację. Oto ona.",
    stage: "Etap",
    applied: "Wysłano",
    nextHeading: "Co zwykle dzieje się dalej",
    viewVacancy: "Zobacz ofertę pracy",
    coverNote: "Twój list motywacyjny",
    timeline: "Historia",
    nextSteps: {
      applied: "Pracodawca otrzymał twoją aplikację. Pracodawcy zwykle najpierw otwierają nowe aplikacje, więc twoja powinna zostać wkrótce sprawdzona.",
      viewed: "Pracodawca otworzył twoją aplikację. Może dodać cię do krótkiej listy, zaprosić na rozmowę lub zdecydować, że nie będzie kontynuować.",
      shortlisted: "Pracodawca umieścił cię na krótkiej liście. Zwykle kontaktuje się, aby umówić rozmowę lub poprosić o więcej informacji.",
      interview: "Pracodawca chce z tobą porozmawiać. Sprawdzaj e-mail, w którym otrzymasz datę i godzinę, i przygotuj swoje pytania.",
      offer: "Pracodawca złożył ci ofertę. Przeczytaj ją uważnie i zanim ją przyjmiesz, zapytaj o wszystko, co jest niejasne.",
      hired: "Zatrudniono cię na to stanowisko. Pracodawca poinformuje cię o kolejnych krokach, takich jak formalności i data rozpoczęcia pracy.",
      rejected: "Nie wybrano cię na to stanowisko. Nie wpływa to na twoje pozostałe aplikacje i nadal możesz aplikować na inne oferty.",
      withdrawn: "Ta aplikacja została wycofana. Pracodawca nie ma już dostępu do udostępnionych dokumentów.",
    },
    actors: { you: "Przez ciebie", employer: "Przez pracodawcę", system: "Automatycznie" },
    notes: { you: "Twoja notatka", employer: "Wiadomość od pracodawcy", system: "Notatka" },
  },
  apply: {
    title: "Aplikuj",
    applyFor: (title: string) => `Aplikacja: ${title}`,
    completePassport: "Zanim zaaplikujesz, uzupełnij swój CHARA Passport",
  },
} satisfies Translation<typeof en>;
