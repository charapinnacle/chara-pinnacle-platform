import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-geographies";

export default {
  servedQuestion: {
    recruitment_company: "Dla jakich krajów rekrutujesz?",
    staffing_company: "Do jakich krajów dostarczasz pracowników?",
  },
  servedDescription: {
    recruitment_company: "Kraje, w których umieszczasz pracowników u pracodawców.",
    staffing_company: "Kraje, w których dostarczasz pracowników pracodawcom.",
  },
  servedRequired: {
    recruitment_company: "Wybierz co najmniej jeden kraj, dla którego rekrutujesz.",
    staffing_company: "Wybierz co najmniej jeden kraj, do którego dostarczasz pracowników.",
  },
  sourcesRequired: "Wybierz co najmniej jeden kraj, z którego pozyskujesz pracowników.",
  countriesFromList: "Wybierz kraje z listy.",
  failureTitle: "Nie udało się zapisać krajów",
  countryPlaceholder: "Wpisz kraj",
  noMatchingCountry: "Brak pasującego kraju",
  noCountries: "Nie wybrano jeszcze żadnego kraju.",
  saved: "Kraje zapisane",
  basedIn: "Gdzie masz siedzibę?",
  fromCompanyDetails: "Z danych twojej firmy.",
  sourcesQuestion: "Skąd pozyskujesz pracowników?",
  sourcesDescription: "Kraje, z których pochodzą twoi pracownicy.",
  countriesStep: "Kraje",
  overPlan: (used: number, limit: number, plan: string) =>
    `Obsługiwane kraje: ${formatCount(used, "pl")} z ${formatCount(limit, "pl")} w twoim planie ${plan}.`,
  overUnnamedPlan: (used: number, limit: number) => `Obsługiwane kraje: ${formatCount(used, "pl")} z ${formatCount(limit, "pl")} w twoim planie.`,
  notEnforced:
    "Limity planów nie są jeszcze egzekwowane, więc możesz zapisać te kraje. Gdy zaczną obowiązywać, nie dodasz kraju, dopóki nie zmieścisz się w swoim planie. <link>Porównaj plany</link>",
  saving: "Zapisywanie...",
  continue: "Dalej",
  save: "Zapisz kraje",
  licencePrompt: (country: string) => `Kraj: ${country}. Odpowiedzi na zlecenia rekrutacyjne wymagają licencji. Dodać licencję teraz?`,
  addLicence: (country: string) => `Dodaj licencję<sr> (kraj: ${country})</sr>`,
  later: (country: string) => `Później<sr> (licencja, kraj: ${country})</sr>`,
  releaseOff: "Rejestracja agencji rekrutacyjnych i agencji pracy tymczasowej jest obecnie zamknięta.",
  suspended: "Ta organizacja jest zawieszona, więc nie można zmienić jej krajów.",
} satisfies Translation<typeof en>;
