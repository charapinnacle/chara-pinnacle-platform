import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-completeness";

export default {
  complete: "ukończono",
  meter: "Kompletność CHARA Passport",
  next: "Dalej:",
  profileComplete: "Profil kompletny",
  nudgeLabel: "Uzupełnij swój CHARA Passport",
  nudge: "Kompletny CHARA Passport daje pracodawcom więcej informacji do działania.",
  done: "gotowe",
  notDone: "niegotowe",
  howCalculated: "Jak to jest obliczane?",
  explanation: "Wynik to suma punktów za ukończone elementy, na 100 możliwych. Nic innego się nie liczy.",
  points: (label: string, weight: number) =>
    `${label}: ${weight} ${plural("pl", weight, { one: "punkt", few: "punkty", many: "punktów", other: "punktu" })}`,
  items: {
    names: { label: "Imię, nazwisko i kraj", rule: "Twoje imię, nazwisko i kraj" },
    occupation: { label: "Zawód", rule: "Zawód wybrany z listy ISCO-08" },
    skills: { label: "Umiejętności", rule: "Co najmniej 3 umiejętności" },
    cv: { label: "CV", rule: "CV, które przeszło kontrolę pliku" },
    languages: { label: "Języki", rule: "Co najmniej 1 język" },
    experience: { label: "Lata doświadczenia", rule: "Dowolna liczba lat, także 0" },
    availability: { label: "Dostępność", rule: "Dowolny wybór, także brak dostępności" },
    authorization: { label: "Zezwolenie na pracę", rule: "Co najmniej jeden kraj z ważnym zezwoleniem na pracę" },
    headline: { label: "Nagłówek", rule: "Niepusty nagłówek" },
    training: { label: "Szkolenia", rule: "Co najmniej 1 wpis o szkoleniu" },
    employmentHistory: { label: "Historia zatrudnienia", rule: "Co najmniej 1 wpis w historii zatrudnienia" },
  },
} satisfies Translation<typeof en>;
