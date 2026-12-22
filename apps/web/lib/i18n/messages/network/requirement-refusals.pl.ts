import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-refusals";

export default {
  requirement: {
    releaseOff: "Zapotrzebowań kadrowych nie można teraz zmieniać.",
    suspended: "Ta organizacja jest zawieszona, więc jej zapotrzebowań kadrowych nie można zmieniać.",
    notAllowed: "Nie możesz tworzyć ani edytować zapotrzebowań kadrowych tej firmy.",
    notFound: "Nie znaleziono tego zapotrzebowania kadrowego.",
    final: "To zapotrzebowanie kadrowe jest zamknięte lub obsadzone, więc nie można go już zmienić.",
    stale: "Ktoś inny zmienił to zapotrzebowanie, odśwież stronę.",
    tooManyChanges: "Dziś wprowadzono zbyt wiele zmian. Spróbuj ponownie jutro.",
    hidden:
      "To zapotrzebowanie kadrowe zostało ukryte przez moderację, więc nie można go zmienić. Powody i sposób złożenia odwołania znajdziesz na stronie zapotrzebowania.",
  },
  fields: {
    checkValue: "Sprawdź tę wartość.",
    startDateRange: "Wybierz datę rozpoczęcia od dziś do 3 lat naprzód.",
    occupationsRange: "Dodaj od 1 do 10 różnych zawodów, każdy z całkowitą liczbą pracowników.",
    quantitiesTotal: "Suma liczb musi być równa liczbie pracowników.",
    destinationsRange: "Dodaj do 9 dodatkowych krajów docelowych z listy.",
    salaryOrder: "Minimalne wynagrodzenie nie może być wyższe niż maksymalne.",
    salaryTerms: "Podając wynagrodzenie, wybierz walutę i okres wynagrodzenia.",
    selectCountry: "Wybierz kraj z listy.",
    selectIndustry: "Wybierz branżę z listy.",
    selectCurrency: "Wybierz walutę z listy.",
    selectEachOccupation: "Wybierz każdy zawód z listy.",
    wholeNumberEach: "Wpisz całkowitą liczbę pracowników dla każdego zawodu.",
    selectEachDestination: "Wybierz każdy kraj docelowy z listy.",
  },
  lifecycle: {
    notPossible: "Ta zmiana nie jest możliwa w obecnym statusie zapotrzebowania. Odśwież stronę.",
    closesOnPassed: "Data zamknięcia minęła. Przedłuż zapotrzebowanie, zanim otworzysz je ponownie.",
    extensionLimit: "Tego zapotrzebowania nie można już przedłużyć.",
    startDatePassed: "Data rozpoczęcia minęła. Przed publikacją edytuj zapotrzebowanie i wybierz nową datę rozpoczęcia.",
    quantities: "Suma liczb nie jest już równa liczbie pracowników. Przed publikacją edytuj zapotrzebowanie.",
  },
  vacancies: {
    notOpen: "Oferty pracy można tworzyć tylko z otwartego zapotrzebowania. Odśwież stronę.",
  },
} satisfies Translation<typeof en>;
