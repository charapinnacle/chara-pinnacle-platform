import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-workforce";

export default {
  failureTitle: "Nie udało się przeszukać dostępnych pracowników",
  heading: "Dostępni pracownicy",
  intro:
    "Kto może dostarczyć ci pracowników na czas. Liczą się tylko niedawno potwierdzone ogłoszenia; miesięczna liczba pracowników liczy się proporcjonalnie. Najpierw pokazujemy partnerów, którzy mają wszystkich pracowników dostępnych od razu, potem tych z najnowszym potwierdzeniem.",
  formLabel: "Szukaj dostępnych pracowników",
  occupation: "Zawód",
  chooseOccupation: "Wybierz zawód",
  noMatchingOccupation: "Brak pasującego zawodu",
  destination: "Kraj docelowy",
  chooseCountry: "Wybierz kraj",
  noMatchingCountry: "Brak pasującego kraju",
  workersNeeded: "Potrzebni pracownicy",
  withinDays: "W ciągu (dni)",
  searching: "Wyszukiwanie...",
  search: "Szukaj dostępnych pracowników",
  notInPlan: "Wyszukiwanie dostępnych pracowników wymaga płatnego planu dla pracodawców.",
  rateLimited: "Zbyt wiele wyszukiwań. Poczekaj minutę i spróbuj ponownie.",
  noPartner: (days: number) =>
    `Żaden partner nie może tego zapewnić w ciągu ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}`,
  tryLonger: "Spróbuj dłuższego terminu lub mniejszej liczby pracowników.",
  canSupply: (count: number) => `Partnerzy, którzy mogą to zapewnić: ${count}`,
  canSupplyMore: (count: number) => `Partnerzy, którzy mogą to zapewnić: ${count}, więcej na żądanie`,
  listLabel: "Partnerzy z dostępnymi pracownikami",
  showMore: "Pokaż więcej partnerów",
  supplierLine: (now: string, supply: string) => `Dostępnych teraz: ${now}, w wybranym terminie: ${supply}`,
  listingFrom: (country: string, available: string, monthly: string, date: string) =>
    `${country}: dostępnych ${available}, miesięcznie ${monthly}, od ${date}.`,
  listingNow: (country: string, available: string, monthly: string) =>
    `${country}: dostępnych ${available}, miesięcznie ${monthly}, dostępni od razu.`,
  errors: {
    occupation: "Wybierz zawód z listy.",
    destination: "Wybierz kraj docelowy z listy.",
    workers: "Podaj liczbę pracowników od 1 do 100 000.",
    withinDays: "Podaj liczbę dni od 1 do 365.",
  },
} satisfies Translation<typeof en>;
