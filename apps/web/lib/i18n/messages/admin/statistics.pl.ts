import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./statistics";

export default {
  title: "Statystyki",
  intro: "Aplikacje według etapu, tylko liczby. Dni w UTC, oba włącznie, najwyżej 366.",
  introWithPartners: "Aplikacje według etapu, wyszukiwania partnerów i sieć partnerów, tylko liczby. Dni w UTC, oba włącznie, najwyżej 366.",
  from: "Od",
  to: "Do",
  show: "Pokaż",
  partnerSearches: "Wyszukiwania partnerów",
  partnerNetwork: "Sieć partnerów",
  partnerNetworkIntro:
    "Organizacje partnerskie, ich weryfikacja i moderacja, wyszukiwania, zapisania i obserwacje w podziale na okresy, z własnym zakresem i okresem. Wartość poniżej progu prywatności nie jest pokazywana.",
  stages: {
    caption: (from: string, to: string) => `Aplikacje utworzone od ${from} do ${to}`,
    stage: "Etap",
    applications: "Aplikacje",
    allStages: "Wszystkie etapy",
  },
  searches: {
    kinds: {
      recruitment: "Wyszukiwania partnerów rekrutacyjnych",
      staffing: "Wyszukiwania partnerów pracy tymczasowej",
      available_workforce: "Wyszukiwania dostępnej kadry",
      employers: "Wyszukiwania pracodawców",
    },
    caption: (label: string, from: string, to: string) => `${label}: od ${from} do ${to}`,
    zeroCaption: (label: string, from: string, to: string) => `${label} bez wyników według kraju docelowego: od ${from} do ${to}`,
    searches: "Wyszukiwania",
    count: "Liczba",
    share: "Udział",
    withResults: "Z co najmniej jednym wynikiem",
    withoutResults: "Bez wyników",
    all: "Wszystkie wyszukiwania",
    destination: "Kraj docelowy",
    searchesWithoutResults: "Wyszukiwania bez wyników",
    noDestination: (min: number) => `Żaden kraj docelowy nie ma co najmniej ${min} wyszukiwań bez wyników.`,
  },
} satisfies Translation<typeof en>;
