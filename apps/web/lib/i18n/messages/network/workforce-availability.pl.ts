import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability";

export default {
  saveFailed: "Nie udało się zapisać wpisu",
  addListing: "Dodaj wpis",
  listingsOfLimit: (count: number, limit: number) =>
    `${formatCount(count, "pl")} z ${formatCount(limit, "pl")} ${plural("pl", limit, { one: "wpisu", few: "wpisów", many: "wpisów", other: "wpisu" })}.`,
  emptyTitle: "Nie podano jeszcze dostępności",
  emptyMember: "Pracowników, których twoja firma może dostarczyć, podaje właściciel lub administrator.",
  emptyNoProfile:
    "Wpis wskazuje jeden z oferowanych przez ciebie zawodów i jeden z krajów, z których pozyskujesz pracowników. Najpierw dodaj je powyżej.",
  listLabel: "Wpisy o dostępności",
  heading: (occupation: string, country: string) => `${occupation}, ${country}`,
  listingName: (occupation: string, country: string) => `${occupation}, ${country}`,
  edit: "Edytuj",
  delete: "Usuń",
  theListingFor: (name: string) => ` wpis: ${name}`,
  editTitle: "Edytuj wpis",
  deleteTitle: (name: string) => `Usunąć wpis (${name})?`,
  listingSaved: "Wpis zapisany",
  occupation: "Zawód",
  chooseOccupation: "Wybierz zawód",
  noMatchingOccupation: "Brak pasującego zawodu",
  sourceCountry: "Kraj pochodzenia",
  chooseCountry: "Wybierz kraj",
  noMatchingCountry: "Brak pasującego kraju",
  forExample: (value: string) => `Na przykład ${value}`,
  availableFrom: "Dostępni od",
  availableFromHint: "Wcześniejsza data zostanie zapisana jako dzisiejsza.",
  skillsLegend: "Umiejętności pracowników",
  optional: "(opcjonalnie)",
  language: "Język",
  chooseLanguage: "Wybierz język",
  noMatchingLanguage: "Brak pasującego języka",
  levelAtLeast: "Poziom co najmniej",
  chooseLevel: "Wybierz poziom",
  experienceAtLeast: "Doświadczenie co najmniej (lata)",
  certificates: "Certyfikaty i testy",
  certificatesHint: (max: number) =>
    `Na przykład „spawacze ISO 9606-1, 3G i 6G, po teście zawodowym”. Do ${formatCount(max, "pl")} znaków.`,
  cancel: "Anuluj",
  saving: "Zapisywanie...",
  saveListing: "Zapisz wpis",
  deleteFailed: "Nie udało się usunąć wpisu",
  deleteBody: "Wpis zostanie usunięty. Tej operacji nie można cofnąć.",
  listingDeleted: "Wpis usunięty",
  deleteListing: "Usuń wpis",
  partnerTypes: {
    recruitment_company: {
      available: "Kandydaci gotowi do przedstawienia",
      monthly: "Kandydaci rekrutowani miesięcznie",
      intro: "Ilu sprawdzonych kandydatów możesz przedstawić teraz i rekrutować co miesiąc, dla jednego zawodu i kraju pochodzenia.",
      line: (available: number, monthly: number, date: string) =>
        `Gotowi kandydaci: ${formatCount(available, "pl")}, miesięcznie: ${formatCount(monthly, "pl")}, od ${date}`,
      empty: "Podaj, ilu kandydatów możesz przedstawić teraz i rekrutować co miesiąc, dla każdego zawodu i kraju pochodzenia.",
    },
    staffing_company: {
      available: "Pracownicy dostępni teraz",
      monthly: "Kolejni pracownicy miesięcznie",
      intro: "Ilu zatrudnionych u ciebie pracowników możesz dostarczyć teraz i co miesiąc, dla jednego zawodu i kraju pochodzenia.",
      line: (available: number, monthly: number, date: string) =>
        `Dostępni: ${formatCount(available, "pl")}, miesięcznie: ${formatCount(monthly, "pl")}, od ${date}`,
      empty: "Podaj, ilu pracowników możesz dostarczyć teraz i co miesiąc, dla każdego zawodu i kraju pochodzenia.",
    },
  },
  errors: {
    chooseOccupation: "Wybierz zawód.",
    occupationNotOffered: "Wybierz jeden z oferowanych przez ciebie zawodów.",
    chooseSourceCountry: "Wybierz kraj pochodzenia.",
    countryNotSourced: "Wybierz jeden z krajów, z których pozyskujesz pracowników.",
    enterAvailable: "Podaj, ilu pracowników jest dostępnych teraz.",
    enterMonthly: "Podaj, ilu pracowników możesz dostarczać co miesiąc.",
    enterAvailableFrom: "Podaj datę, od której pracownicy są dostępni.",
    wholeNumber: (min: number, max: number) => `Podaj liczbę całkowitą od ${formatCount(min, "pl")} do ${formatCount(max, "pl")}.`,
    validDate: "Wybierz prawidłową datę.",
    dateWithinDays: (days: number) =>
      `Wybierz datę najwyżej ${formatCount(days, "pl")} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} naprzód.`,
  },
} satisfies Translation<typeof en>;
