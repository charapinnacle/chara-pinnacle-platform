import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers-search";

export default {
  filterEmployers: "Filtruj pracodawców",
  destination: "Kraj docelowy",
  anyDestination: "Dowolny kraj docelowy",
  noCountry: "Brak pasującego kraju",
  industry: "Branża",
  anyIndustry: "Dowolna branża",
  occupation: "Zawód",
  anyOccupation: "Dowolny zawód",
  noOccupation: "Brak pasującego zawodu",
  minWorkers: "Minimalna liczba potrzebnych pracowników",
  availableOnProfessional: "Dostępne w planie Professional.",
  seePlans: "Zobacz plany",
  searching: "Wyszukiwanie...",
  showEmployers: "Pokaż pracodawców",
  saveSearch: "Zapisz wyszukiwanie",
  notSaved: "Nie zapisano wyszukiwania",
  saved: "Zapisano wyszukiwanie",
  notDeleted: "Nie usunięto zapisanego wyszukiwania",
  deleteLabel: (label: string) => `Usuń zapisane wyszukiwanie: ${label}`,
  deleted: "Usunięto zapisane wyszukiwanie",
  delete: "Usuń",
  errors: {
    destination: "Wybierz kraj docelowy z listy.",
    industry: "Wybierz branżę z listy.",
    occupation: "Wybierz zawód z listy.",
    workers: "Wpisz liczbę pracowników od 1 do 100 000.",
    cursor: "Link do strony jest nieprawidłowy, więc wyświetlana jest pierwsza strona.",
  },
} satisfies Translation<typeof en>;
