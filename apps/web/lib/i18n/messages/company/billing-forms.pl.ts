import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-forms";

export default {
  oneTrialRule: "Każdemu podmiotowi prawnemu przysługuje jeden bezpłatny okres próbny.",
  loadError: "Nie udało się wczytać danych rozliczeniowych",
  manageBilling: "Zarządzaj rozliczeniami",
  couldNotOpenBilling: "Nie udało się otworzyć rozliczeń",
  openingBilling: "Otwieranie rozliczeń...",
  checkout: {
    couldNotStart: "Nie udało się rozpocząć płatności",
    billingCountry: "Kraj rozliczenia",
    chooseCountry: "Wybierz kraj",
    vatId: "Numer VAT UE",
    vatIdHint: "Na przykład DE123456789. Podaj go, numer rejestrowy albo oba.",
    registrationNumber: "Numer rejestrowy firmy",
    continuing: "Przechodzenie do płatności...",
    continue: "Przejdź do płatności",
  },
  legalEntity: {
    couldNotSave: "Nie udało się zapisać identyfikatora",
    saved: "Identyfikator zapisany",
    identifier: "Numer rejestrowy firmy lub numer VAT",
    kind: "Rodzaj identyfikatora",
    chooseKind: "Wybierz rodzaj",
    saving: "Zapisywanie...",
    save: "Zapisz identyfikator",
  },
  errors: {
    missingIdentifier: "Podaj numer VAT UE lub numer rejestrowy firmy.",
    badVatId: "Wpisz 2 litery, a po nich od 6 do 12 liter lub cyfr; spacje, kropki, łączniki i ukośniki są pomijane.",
    badRegistrationNumber: "Wpisz od 4 do 32 liter lub cyfr; spacje, kropki, łączniki i ukośniki są pomijane.",
    chooseBillingCountry: "Wybierz kraj rozliczenia.",
    acceptTerms: "Zaakceptuj Warunki subskrypcji i rozliczeń, aby kontynuować.",
    chooseIdentifierKind: "Wybierz rodzaj identyfikatora.",
  },
} satisfies Translation<typeof en>;
