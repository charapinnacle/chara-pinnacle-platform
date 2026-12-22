import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers";

export default {
  title: "Znajdź pracodawców",
  intro:
    "Pracodawcy z publiczną stroną firmy i otwarte zlecenia rekrutacyjne, które możesz zrealizować, od najnowszej aktywności. Jeśli pracodawca nie chce być wymieniony z nazwy, jego zlecenie jest wyświetlane osobno jako „Firma nieujawniona”.",
  howOrdered: "Jak porządkowane są wyniki",
  someFiltersIgnored: "Niektóre filtry zostały pominięte",
  jobOrdersOf: (name: string) => `Zlecenia rekrutacyjne: ${name}`,
  whyOnlyTitle: (title: string) => `Dlaczego widoczny jest tylko tytuł: ${title}`,
  openJobOrder: "Otwórz zlecenie rekrutacyjne",
  refusals: {
    not_listed: "Wyszukiwarka pracodawców jest dla firm widocznych w katalogach partnerów. Twoja firma nie jest jeszcze w nich widoczna.",
    profile_hidden: "Nasz zespół ukrył profil twojej firmy, więc wyszukiwarka pracodawców jest dla niej niedostępna.",
    organization_suspended: "Twoja firma jest zawieszona, więc wyszukiwarka pracodawców jest dla niej niedostępna.",
    plan_required:
      "Wyszukiwarka pracodawców jest częścią płatnych planów dla partnerów. Wybierz plan, aby wyszukiwać pracodawców i ich zlecenia rekrutacyjne.",
  },
  choosePlan: "Wybierz plan",
  seeReview: "Zobacz weryfikację twojej firmy",
  seeDecision: "Zobacz decyzję",
  askOwner: "Poproś właściciela lub administratora firmy o wybranie planu.",
  tooManySearches: "Zbyt wiele wyszukiwań. Odczekaj minutę i spróbuj ponownie.",
  advancedRequired: "Filtry zawodu i wielkości są dostępne w planie Professional.",
  searchWithoutThem: "Szukaj bez nich",
  noMatchTitle: "Żaden pracodawca ani zlecenie nie pasuje do filtrów",
  noneTitle: "Nie ma jeszcze pracodawców ani zleceń pasujących do twojego profilu",
  noMatchDescription: "Użyj mniejszej liczby filtrów lub wybierz inny kraj docelowy.",
  noneDescription: "Pracodawcy pojawiają się tutaj, gdy opublikują stronę firmy lub zlecenie rekrutacyjne dla krajów, w których działasz.",
  clearFilters: "Wyczyść filtry",
  editWhereYouServe: "Edytuj sekcję „Gdzie działasz”",
  results: "Pracodawcy i zlecenia rekrutacyjne",
  showMore: "Pokaż więcej wyników",
  backToFirstPage: "Wróć do pierwszej strony",
  savedSearches: "Zapisane wyszukiwania",
  noSavedSearches: "Nie ma jeszcze zapisanych wyszukiwań. Wybierz filtry i kliknij „Zapisz wyszukiwanie”.",
  resultsShown: (count: number) =>
    plural("pl", count, {
      one: `Wyświetlono ${formatCount(count, "pl")} wynik`,
      few: `Wyświetlono ${formatCount(count, "pl")} wyniki`,
      many: `Wyświetlono ${formatCount(count, "pl")} wyników`,
      other: `Wyświetlono ${formatCount(count, "pl")} wyniku`,
    }),
  resultsShownMore: (count: number) =>
    plural("pl", count, {
      one: `Wyświetlono ${formatCount(count, "pl")} wynik, więcej na następnej stronie`,
      few: `Wyświetlono ${formatCount(count, "pl")} wyniki, więcej na następnej stronie`,
      many: `Wyświetlono ${formatCount(count, "pl")} wyników, więcej na następnej stronie`,
      other: `Wyświetlono ${formatCount(count, "pl")} wyniku, więcej na następnej stronie`,
    }),
  vacancies: (count: number) =>
    plural("pl", count, {
      one: `${formatCount(count, "pl")} publiczna oferta pracy`,
      few: `${formatCount(count, "pl")} publiczne oferty pracy`,
      many: `${formatCount(count, "pl")} publicznych ofert pracy`,
      other: `${formatCount(count, "pl")} publicznej oferty pracy`,
    }),
  jobOrders: (count: number) => `Otwarte zlecenia rekrutacyjne dla ciebie: ${formatCount(count, "pl")}`,
  jobOrdersNewest: (count: number, shown: number) =>
    `Otwarte zlecenia rekrutacyjne dla ciebie: ${formatCount(count, "pl")}, wyświetlono najnowsze: ${formatCount(shown, "pl")}`,
  atLeastWorkers: (count: number) =>
    plural("pl", count, {
      one: `co najmniej ${formatCount(count, "pl")} pracownik`,
      few: `co najmniej ${formatCount(count, "pl")} pracowników`,
      many: `co najmniej ${formatCount(count, "pl")} pracowników`,
      other: `co najmniej ${formatCount(count, "pl")} pracownika`,
    }),
  actions: {
    releaseOff: "Wyszukiwarka pracodawców jest obecnie niedostępna.",
    chooseFilter: "Wybierz co najmniej jeden filtr, aby zapisać wyszukiwanie.",
    notInPlan: "Zapisane wyszukiwania są dostępne w planach Professional i Enterprise.",
    invalid: "Wybierz filtry z list, aby zapisać wyszukiwanie.",
    alreadyDeleted: "To zapisane wyszukiwanie zostało już usunięte.",
  },
} satisfies Translation<typeof en>;
