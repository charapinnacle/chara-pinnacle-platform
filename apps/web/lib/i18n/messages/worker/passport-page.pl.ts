import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-page";

export default {
  title: "CHARA Passport",
  description: "Twój profil tak, jak widzą go pracodawcy, gdy go udostępnisz. Każda część zapisuje się osobno.",
  yourName: "Twoje imię i nazwisko",
  addHeadline: "Dodaj poniżej nagłówek i swój kraj.",
  profileSections: "Sekcje profilu",
  groups: {
    aboutYou: "O tobie",
    experience: "Doświadczenie",
    lookingFor: "Czego szukasz",
    visibility: "Widoczność i dokumenty",
  },
  links: {
    basics: "Twoje dane",
    occupation: "Zawód",
    skills: "Umiejętności",
    languages: "Języki",
    experience: "Doświadczenie i dostępność",
    education: "Wykształcenie",
    training: "Szkolenia",
    employmentHistory: "Historia zatrudnienia",
    countries: "Kraje",
    industries: "Branże",
    employmentTypes: "Rodzaje zatrudnienia",
    authorizations: "Zezwolenie na pracę",
    findWorkers: "Wyszukiwarka pracowników",
    documents: "Dokumenty",
    accessLog: "Dziennik dostępu",
  },
  sections: {
    completeness: "Kompletność",
    preferredCountries: "Preferowane kraje",
    preferredIndustries: "Preferowane branże",
    preferredEmploymentTypes: "Preferowane rodzaje zatrudnienia",
    documents: "Zarządzaj dokumentami",
  },
  descriptions: {
    education: "Szkoły, uczelnie i uniwersytety.",
    training: "Ukończone kursy i zdobyte kwalifikacje.",
    employmentHistory: "Twoje dotychczasowe prace, z podziałem na miesiące.",
    authorizations: "Kraje, w których możesz pracować. Dodaj tylko kraj i, jeśli jest, datę wygaśnięcia.",
    findWorkers:
      "Pracodawcy i agencje rekrutacyjne szukają pracowników w wyszukiwarce pracowników. Widzą twoją kartę tylko wtedy, gdy ją włączysz, i nigdy nie widzą twojego imienia i nazwiska.",
    documents: "Tylko ty widzisz swoje dokumenty: są przechowywane prywatnie, a tutaj możesz je pobrać, zmienić ich nazwę lub je usunąć.",
    accessLog:
      "Za każdym razem, gdy organizacja otworzy jeden z twoich dokumentów, zostaje to zapisane tutaj z datą i godziną. Jeśli nie rozpoznajesz wpisu, zgłoś go.",
  },
} satisfies Translation<typeof en>;
