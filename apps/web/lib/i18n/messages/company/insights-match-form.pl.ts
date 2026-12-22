import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match-form";

export default {
  ariaLabel: "Czego potrzebujesz",
  failureTitle: "Nie udało się znaleźć dopasowań",
  destination: "Kraj docelowy",
  chooseCountry: "Wybierz kraj",
  industry: "Branża",
  chooseIndustry: "Wybierz branżę",
  occupation: "Zawód",
  searchOccupation: "Wyszukaj zawód",
  noOccupation: "Brak pasującego zawodu",
  workers: "Liczba pracowników",
  start: "Data rozpoczęcia",
  recruitment: "Rodzaj rekrutacji",
  chooseRecruitment: "Wybierz rodzaj rekrutacji",
  submit: "Znajdź dopasowania",
  submitting: "Wyszukiwanie dopasowań...",
  notInPlan: "CHARA Match jest częścią każdego płatnego planu dla pracodawców.",
  upgrade: "Zmień plan na wyższy",
  askOwner: "Poproś właściciela lub administratora twojej organizacji o wybranie planu.",
  tooManySearches: "Zbyt wiele wyszukiwań. Poczekaj minutę i spróbuj ponownie.",
  errors: {
    selectCountry: "Wybierz kraj z listy.",
    selectIndustry: "Wybierz branżę z listy.",
    selectOccupation: "Wybierz zawód z listy.",
    enterWorkers: "Podaj liczbę pracowników.",
    workersRange: (max: number) => `Podaj liczbę całkowitą od 1 do ${formatCount(max, "pl")}.`,
    enterStart: "Podaj datę rozpoczęcia.",
    validDate: "Wybierz prawidłową datę.",
    startInPast: "Data rozpoczęcia nie może być w przeszłości.",
    startTooLate: "Wybierz datę rozpoczęcia w ciągu najbliższych 3 lat.",
    selectRecruitment: "Wybierz rodzaj rekrutacji.",
    checkValue: "Sprawdź tę wartość i spróbuj ponownie.",
  },
} satisfies Translation<typeof en>;
