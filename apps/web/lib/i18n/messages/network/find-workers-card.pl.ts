import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-card";

export default {
  experience: "Doświadczenie",
  availability: "Dostępność",
  livesIn: "Kraj zamieszkania",
  languages: "Języki",
  skills: "Umiejętności",
  preferredCountries: "Preferowane kraje",
  mayWorkIn: "Prawo do pracy",
  preferredIndustries: "Preferowane branże",
  preferredEmploymentTypes: "Preferowane formy zatrudnienia",
  training: "Szkolenia",
  employmentHistory: "Historia zatrudnienia",
  noneAdded: "Nie dodano",
  occupationNotSet: "Nie podano zawodu",
  availableNow: "Dostępny od zaraz",
  availableFrom: (date: string) => `Dostępny od ${date}`,
  notAvailable: "Obecnie niedostępny",
  noExperience: "Brak doświadczenia",
  yearsOfExperience: (years: number) =>
    plural("pl", years, {
      one: `${years} rok doświadczenia`,
      few: `${years} lata doświadczenia`,
      many: `${years} lat doświadczenia`,
      other: `${years} roku doświadczenia`,
    }),
  since: (month: string) => `od ${month}`,
  period: (from: string, to: string) => `${from} – ${to}`,
  roleIn: (role: string, country: string, period: string) => `${role}, ${country}, ${period}`,
  shows: [
    "Twój nagłówek, zawód, umiejętności i lata doświadczenia",
    "Twoje języki i dostępność",
    "Kraj, w którym mieszkasz, preferowane kraje i kraje, w których możesz pracować",
    "Szkolenia, historia zatrudnienia i preferowane branże, tylko jeśli je włączysz",
  ],
  neverShows: [
    "Twoje imię i nazwisko ani zdjęcie",
    "Twój adres e-mail, numer telefonu ani inne dane kontaktowe",
    "Twoje dokumenty, na przykład CV",
    "Nazwy twoich poprzednich pracodawców",
  ],
} satisfies Translation<typeof en>;
