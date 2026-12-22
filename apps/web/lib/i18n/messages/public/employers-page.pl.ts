import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./employers-page";

export default {
  eyebrow: "Dla pracodawców",
  heading: "Zatrudniaj z globalnej sieci pracy.",
  lead: "Opublikuj ofertę, oceniaj wszystkich kandydatów w jednym procesie i informuj ich na każdym etapie.",
  seePricing: "Zobacz cennik",
  stepsEyebrow: "Jak wygląda zatrudnianie",
  stepsTitle: "Od oferty do zatrudnienia w trzech krokach.",
  steps: [
    {
      title: "Opublikuj ofertę",
      text: "Określ miejsce pracy, wynagrodzenie, warunki, zakwaterowanie i wsparcie wizowe oraz to, czy zapraszasz kandydatów lokalnych, czy z zagranicy.",
    },
    {
      title: "Oceniaj kandydatów w jednym procesie",
      text: "Przesuwaj każdego kandydata przez kolejne etapy, dodawaj notatki dla zespołu i twórz krótką listę, jeśli obejmuje to twój plan.",
    },
    { title: "Zatrudniaj i informuj wszystkich", text: "Kandydat śledzi każdy etap aplikacji na własnym pulpicie." },
  ],
  factsEyebrow: "Co otrzymujesz",
  factsTitle: "Stworzone dla zespołów, które rekrutują razem.",
  factsLabel: "Co otrzymuje twoja organizacja",
  facts: [
    { title: "Twój zespół z rolami", text: "Zapraszaj współpracowników jako administratorów lub członków, do limitu wielkości zespołu w twoim planie." },
    {
      title: "Weryfikacja dwuetapowa",
      text: "Właściciele i administratorzy potwierdzają drugi krok, zanim otworzą kandydatów, zespół, profil firmy lub rozliczenia.",
    },
    {
      title: "Bezpieczne otwieranie dokumentów",
      text: "Dokumenty kandydatów otwierają się przez linki ważne przez ograniczony czas, a kandydat widzi, która organizacja je otworzyła.",
    },
    {
      title: "Zgłoszenia i moderacja",
      text: "Każdy może zgłosić ofertę, a zespół ds. zaufania i bezpieczeństwa może ją ukryć z pisemnym uzasadnieniem.",
    },
  ],
  pricing: "Cennik",
  perExcludingVat: (per: string) => `${per}, bez VAT`,
  planName: (name: string) => `Plan ${name}.`,
  freeTrial: (days: number) =>
    `Bezpłatny okres próbny: ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}.`,
  higherPlans: "Wyższe plany znajdziesz na stronie cennika.",
  plansOnPricingPage: "Plany i ich ceny znajdziesz na stronie cennika.",
  seeAllPlans: "Zobacz wszystkie plany",
  readyToHire: "Chcesz zatrudniać?",
} satisfies Translation<typeof en>;
