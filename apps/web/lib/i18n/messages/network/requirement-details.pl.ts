import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-details";

export default {
  view: {
    numberOfWorkers: "Liczba pracowników",
    location: "Lokalizacja",
    furtherDestinations: "Dodatkowe kraje docelowe",
    industry: "Branża",
    startDate: "Data rozpoczęcia",
    projectDuration: "Czas trwania projektu",
    permanent: "Stałe lub na czas nieokreślony",
    employmentType: "Rodzaj zatrudnienia",
    experience: "Doświadczenie",
    notStated: "Nie podano",
    salary: "Wynagrodzenie lub budżet",
    accommodation: "Zakwaterowanie",
    workPermit: "Pomoc w uzyskaniu zezwolenia na pracę",
    visa: "Pomoc wizowa",
    recruitment: "Rekrutacja",
    partners: "Partnerzy kadrowi",
    whoCanSeeIt: "Kto może je zobaczyć",
    marketplaceWithName: "Giełda zleceń rekrutacyjnych, z nazwą twojej firmy",
    marketplaceWithoutName: "Giełda zleceń rekrutacyjnych, bez nazwy twojej firmy",
    publishedOn: "Data publikacji",
    occupations: "Zawody",
    skills: "Umiejętności",
    yes: "Tak",
    no: "Nie",
  },
  history: {
    loadFailed: "Nie udało się wczytać zmian. Odśwież stronę, aby spróbować ponownie.",
    changedOn: (date: string) => `Zmieniono <time>${date}</time>`,
    changedOnBy: (date: string, who: string) => `Zmieniono <time>${date}</time> · ${who}`,
    before: "Przed: ",
    after: "Po: ",
    none: "Brak",
    formerMember: "Były członek",
    companyMember: "Członek twojej firmy",
  },
  notice: {
    closesOn: (date: string) => `Zamknięcie: <time>${date}</time>`,
    extendHint: "Przedłuż je, jeśli nadal potrzebujesz pracowników; partnerzy mogą odpowiadać do tego dnia.",
    pausedNote:
      "Wstrzymane przez ciebie zapotrzebowanie także zostanie zamknięte tego dnia, chyba że je przedłużysz. Zapotrzebowanie wstrzymane z powodu wygaśnięcia subskrypcji pozostaje wstrzymane, dopóki nie otworzysz go ponownie.",
  },
  partners: {
    heading: "Partnerzy dla tego zapotrzebowania",
    draft: (countries: string) =>
      `Zobacz podgląd partnerów z katalogu, którzy obsługują te zawody. Kraje docelowe: ${countries}. Opublikuj zapotrzebowanie, aby z nimi współpracować.`,
    published: (countries: string) =>
      `Zobacz partnerów z katalogu, którzy obsługują te zawody, wraz z powodami, dla których każdy z nich jest sugerowany. Kraje docelowe: ${countries}.`,
    button: "Znajdź partnerów dla tego zapotrzebowania",
  },
  workers: {
    heading: "Pracownicy dla tego zapotrzebowania",
    body: "Przeszukaj pracowników, którzy zgodzili się na wyszukiwanie, zaczynając od zawodu i miejsca docelowego tego zapotrzebowania, i zapisz pasujące karty.",
    button: "Znajdź pracowników dla tego zapotrzebowania",
  },
  match: {
    body: "Zobacz pracowników, partnerów rekrutacyjnych i partnerów pracy tymczasowej, których profile pasują do tego zapotrzebowania, i dlaczego każdy z nich pasuje.",
    button: "Znajdź dopasowania",
  },
  vacancies: {
    heading: "Oferty pracy do bezpośrednich aplikacji",
    loadFailed: "Nie udało się wczytać powiązanych ofert pracy. Odśwież stronę, aby spróbować ponownie.",
    introCreate:
      "Kandydaci nie aplikują na zapotrzebowanie kadrowe. Utwórz szkic oferty pracy dla każdego zawodu, sprawdź go i opublikuj, aby otrzymywać aplikacje.",
    introCreated: "Kandydaci nie aplikują na zapotrzebowanie kadrowe. Te oferty pracy utworzono na jego podstawie.",
    anonymous:
      "Partnerzy widzą to zapotrzebowanie jako zlecenie rekrutacyjne bez nazwy twojej firmy. Opublikowana oferta pracy pokazuje nazwę twojej firmy, więc przed publikacją edytuj każdą ofertę i usuń wszystko, co pozwoliłoby partnerom powiązać ją ze zleceniem rekrutacyjnym. Oferty pracy są tworzone bez miasta i wynagrodzenia: wpisanie tego samego miasta i wynagrodzenia co w zleceniu rekrutacyjnym pozwala partnerom powiązać z nim ofertę.",
    list: "Powiązane oferty pracy",
    created: (date: string) => `Utworzono ${date}`,
    none: "Z tego zapotrzebowania nie utworzono jeszcze żadnych ofert pracy.",
  },
} satisfies Translation<typeof en>;
