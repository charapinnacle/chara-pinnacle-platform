import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers";

export default {
  title: "Znajdź pracowników",
  intro:
    "Pracownicy, którzy zgodzili się, by firmy mogły ich znaleźć. Karty pokazują, czym pracownik się zajmuje, gdzie mieszka i chce pracować oraz kiedy jest dostępny, nigdy jego imienia i nazwiska, zdjęcia ani danych kontaktowych.",
  howOrdered: "Jak porządkowane są wyniki",
  searchingForRequirement: (title: string) =>
    `Wyszukiwanie dla zapotrzebowania <link>${title}</link>. Zapisane karty są przechowywane razem z nim.`,
  someFiltersIgnored: "Niektóre filtry zostały pominięte",
  worker: "Pracownik",
  findPartnersFrom: (country: string) => `Znajdź partnerów rekrutacyjnych dla pracowników z kraju: ${country}`,
  requestSentOn: (date: string) => `Prośbę wysłano <time>${date}</time>`,
  viewFullProfile: "Zobacz pełny profil",
  ofWorker: (label: string) => `: ${label}`,
  refusals: {
    not_listed: "Wyszukiwarka pracowników jest dla firm widocznych w katalogach partnerów. Twoja firma nie jest jeszcze w nich widoczna.",
    profile_hidden: "Nasz zespół ukrył profil twojej firmy, więc wyszukiwarka pracowników jest dla niej niedostępna.",
    organization_suspended: "Twoja organizacja jest zawieszona, więc wyszukiwarka pracowników jest dla niej niedostępna.",
    plan_required:
      "Wyszukiwarka pracowników jest częścią płatnych planów. Firmy z płatnym planem wyszukują pracowników, którzy zgodzili się być widoczni, według zawodu, kraju, języków, doświadczenia i dostępności. Karty nigdy nie pokazują imienia i nazwiska, zdjęcia ani danych kontaktowych.",
  },
  upgradePlan: "Zmień plan na wyższy",
  seeReview: "Zobacz weryfikację twojej firmy",
  seeDecision: "Zobacz decyzję",
  askOwner: "Poproś właściciela lub administratora organizacji o wybranie planu.",
  tooManySearches: "Zbyt wiele wyszukiwań. Odczekaj minutę i spróbuj ponownie.",
  advancedRequired:
    "Filtry umiejętności, języków, doświadczenia, branży, formy zatrudnienia i prawa do pracy są dostępne w planach Professional i Enterprise.",
  searchWithoutThem: "Szukaj bez nich",
  results: "Wyniki",
  noMatchTitle: "Żaden pracownik nie pasuje do wyszukiwania",
  noMatchDescription: "Użyj mniejszej liczby filtrów lub wybierz inny zawód.",
  noneVisibleTitle: "Nie ma jeszcze widocznych pracowników",
  noneVisibleDescription: "Pracownicy pojawiają się tutaj, gdy zgodzą się, by firmy mogły ich znaleźć.",
  clearFilters: "Wyczyść filtry",
  workers: "Pracownicy",
  showMore: "Pokaż więcej pracowników",
  backToFirstPage: "Wróć do pierwszej strony",
  noLongerVisible: "Ten pracownik nie jest już widoczny.",
  noLongerVisibleLabel: "pracownik niewidoczny",
  savedForRequirement: "Zapisane dla tego zapotrzebowania",
  savedWorkers: "Zapisani pracownicy",
  noSaved: "Nie ma jeszcze zapisanych pracowników. Kliknij „Zapisz” na karcie, aby ją tu zachować.",
  matchedOn: (items: string) => `Dopasowanie: ${items}`,
  withCountry: (label: string, country: string) => `${label}: ${country}`,
  matchLabels: {
    occupation: "zawód",
    headline: "nagłówek",
    skills: "umiejętności",
    current_country: "kraj zamieszkania",
    destination: "kraj docelowy",
    availability: "dostępność",
    experience: "doświadczenie",
    industry: "branża",
    employment_type: "forma zatrudnienia",
    work_authorization: "prawo do pracy",
  },
  noWorkersFound: "Nie znaleziono pracowników.",
  workersShown: (count: number) =>
    plural("pl", count, {
      one: `Wyświetlono ${formatCount(count, "pl")} pracownika. Więcej na następnej stronie.`,
      few: `Wyświetlono ${formatCount(count, "pl")} pracowników. Więcej na następnej stronie.`,
      many: `Wyświetlono ${formatCount(count, "pl")} pracowników. Więcej na następnej stronie.`,
      other: `Wyświetlono ${formatCount(count, "pl")} pracownika. Więcej na następnej stronie.`,
    }),
  workersFound: (count: number) =>
    plural("pl", count, {
      one: `Znaleziono ${formatCount(count, "pl")} pracownika.`,
      few: `Znaleziono ${formatCount(count, "pl")} pracowników.`,
      many: `Znaleziono ${formatCount(count, "pl")} pracowników.`,
      other: `Znaleziono ${formatCount(count, "pl")} pracownika.`,
    }),
  directContact: {
    partner_required: "Kontakt przez licencjonowanego partnera",
    blocked: "Bezpośredni kontakt jest niedozwolony",
  },
  actions: {
    releaseOff: "Wyszukiwarka pracowników jest obecnie niedostępna.",
    notVisible: "Ten pracownik nie jest już widoczny w wyszukiwarce pracowników.",
    requirementClosed: "Nie można już zapisywać kart dla tego zapotrzebowania, ponieważ zostało zamknięte.",
    notInPlan: "Wyszukiwarka pracowników jest częścią płatnych planów.",
  },
} satisfies Translation<typeof en>;
