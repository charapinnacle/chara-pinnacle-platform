import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-validation";

const plChars = (count: number) => plural("pl", count, { one: "znak", few: "znaki", many: "znaków", other: "znaku" });

export default {
  firstName: {
    required: "Wpisz swoje imię.",
    tooLong: (max: number) => `Imię może mieć najwyżej ${max} ${plChars(max)}.`,
    pattern: "Imię może zawierać tylko litery, spacje, łączniki, apostrofy i kropki.",
  },
  lastName: {
    required: "Wpisz swoje nazwisko.",
    tooLong: (max: number) => `Nazwisko może mieć najwyżej ${max} ${plChars(max)}.`,
    pattern: "Nazwisko może zawierać tylko litery, spacje, łączniki, apostrofy i kropki.",
  },
  headlineTooLong: (max: number) => `Nagłówek może mieć najwyżej ${max} ${plChars(max)}.`,
  headlineOneLine: "Nagłówek musi być jednym wierszem zwykłego tekstu.",
  yearsExperience: (max: number) => `Wpisz liczbę całkowitą od 0 do ${max}.`,
  chooseCountry: "Wybierz kraj.",
  cityTooLong: (max: number) => `Nazwa miasta może mieć najwyżej ${max} ${plChars(max)}.`,
  cityControl: "Nazwa miasta nie może zawierać znaków sterujących.",
  chooseOccupation: "Wybierz zawód z listy.",
  enterSkill: "Wpisz umiejętność.",
  skillTooLong: (max: number) => `Umiejętność może mieć najwyżej ${max} ${plChars(max)}.`,
  skillControl: "Umiejętność nie może zawierać znaków sterujących.",
  skillLimit: (max: number) =>
    `Możesz dodać najwyżej ${max} ${plural("pl", max, { one: "umiejętność", few: "umiejętności", many: "umiejętności", other: "umiejętności" })}`,
  skillDuplicate: "Ta umiejętność jest już dodana.",
  chooseLanguage: "Wybierz język.",
  chooseLevel: "Wybierz poziom.",
  invalidDate: "Wybierz prawidłową datę.",
  chooseAvailability: "Wybierz swoją dostępność.",
  availableFromWindow: (months: number) =>
    `Wybierz datę od dziś do ${months} ${plural("pl", months, { one: "miesiąca", other: "miesięcy" })} naprzód.`,
  expiryWindow: (years: number) =>
    `Wybierz dzisiejszą lub późniejszą datę, maksymalnie ${years} ${plural("pl", years, { one: "rok", few: "lata", many: "lat", other: "roku" })} naprzód.`,
  cefr: {
    A1: "A1 (początkujący)",
    A2: "A2 (podstawowy)",
    B1: "B1 (średnio zaawansowany)",
    B2: "B2 (wyższy średnio zaawansowany)",
    C1: "C1 (zaawansowany)",
    C2: "C2 (biegły)",
  },
  availability: { now: "Od zaraz", from_date: "Od określonej daty", unavailable: "Brak dostępności" },
  month: "Wpisz miesiąc w formacie YYYY-MM, na przykład 2019-03.",
  sensitiveDetails:
    "Nie podawaj numerów dokumentów tożsamości, daty urodzenia, obywatelstwa, wyznania, informacji o zdrowiu ani innych danych wrażliwych.",
  fields: {
    course: "Kurs",
    provider: "Organizator",
    institution: "Szkoła, uczelnia lub uniwersytet",
    qualification: "Kwalifikacja",
    fieldOfStudy: "Kierunek",
    role: "Stanowisko",
    employerName: "Nazwa pracodawcy",
  },
  enter: {
    course: "Wpisz nazwę kursu.",
    institution: "Wpisz szkołę, uczelnię lub uniwersytet.",
    qualification: "Wpisz kwalifikację.",
    role: "Wpisz stanowisko.",
  },
  tooShort: (label: string, min: number) => `Pole „${label}” musi mieć co najmniej ${min} ${plChars(min)}.`,
  tooLong: (label: string, max: number) => `Pole „${label}” może mieć najwyżej ${max} ${plChars(max)}.`,
  oneLine: (label: string) => `Pole „${label}” musi być jednym wierszem zwykłego tekstu.`,
  trainingYear: (first: number, last: number) => `Wpisz rok od ${first} do ${last}.`,
  educationYear: (first: number, last: number) => `Wpisz rok od ${first} do ${last} lub zostaw puste pole.`,
  endYearBeforeStart: "Rok zakończenia nie może być wcześniejszy niż rok rozpoczęcia.",
  startMonthFuture: "Miesiąc rozpoczęcia nie może być w przyszłości.",
  endMonthBeforeStart: "Miesiąc zakończenia nie może być wcześniejszy niż miesiąc rozpoczęcia.",
  chooseIndustry: "Wybierz branżę z listy.",
  chooseEmploymentType: "Wybierz rodzaj zatrudnienia.",
} satisfies Translation<typeof en>;
