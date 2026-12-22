import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./forms";

export default {
  countOf: (count: string, limit: string, noun: string) => `${count} z ${limit} (${noun})`,
  characterCount: (used: number, max: number) => `Znaki: ${formatCount(used, "pl")} z ${formatCount(max, "pl")}`,
  noMatch: "Brak wyników",
  showOptions: (label: string) => `Pokaż opcje: ${label}`,
  remove: (name: string) => `Usuń: ${name}`,
  selectDate: "Wybierz datę",
  noDateChosen: "Nie wybrano daty",
  chooseDate: "Wybierz datę",
  previousMonth: "Poprzedni miesiąc",
  nextMonth: "Następny miesiąc",
  month: "Miesiąc",
  year: "Rok",
  today: "Dzisiaj",
  clear: "Wyczyść",
  atLeastCharacters: (count: number) => `Co najmniej ${count} znaków`,
  showPassword: "Pokaż hasło",
  hidePassword: "Ukryj hasło",
  invalidField: "To pole jest nieprawidłowe",
  thereIsAProblem: "Wystąpił problem",
  readFullText: "Przeczytaj pełny tekst",
  opensInNewTab: "(otwiera się w nowej karcie)",
  accountKinds: {
    worker: { label: "Pracownik", description: "Szukaj pracy i aplikuj na oferty." },
    company: { label: "Pracodawca", description: "Publikuj oferty i zatrudniaj." },
    recruitment_company: { label: "Agencja rekrutacyjna", description: "Znajduj kandydatów dla pracodawców. Widoczna po weryfikacji przez nasz zespół." },
    staffing_company: { label: "Agencja pracy tymczasowej", description: "Dostarczaj pracowników pracodawcom. Widoczna po weryfikacji przez nasz zespół." },
  },
  kindIsFinal: `Tego wyboru nie można później zmienić. Aby korzystać z ${BRAND_NAME} jako pracownik i jako pracodawca, załóż drugie konto z innym adresem e-mail.`,
  organizationTypes: { employer: "Pracodawca", recruitment_company: "Agencja rekrutacyjna", staffing_company: "Agencja pracy tymczasowej" },
  memberRoles: { owner: "Właściciel", admin: "Administrator", member: "Członek" },
} satisfies Translation<typeof en>;
