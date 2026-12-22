import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-response";

export default {
  capacityRequired: "Wpisz liczbę pracowników, których możesz dostarczyć.",
  availableFromRequired: "Wpisz datę, od której możesz dostarczyć pracowników.",
  availableFromPast: "Data nie może być z przeszłości.",
  validDate: "Wybierz prawidłową datę.",
  feeModelRequired: "Wybierz model opłaty.",
  currencyRequired: "Wybierz walutę z listy.",
  feeModelForKind: "Wybierz jeden z oferowanych tu modeli opłat.",
  amountRequired: "Wpisz kwotę.",
  amountFormat: "Wpisz kwotę większą od 0 z maksymalnie 2 miejscami po kropce, np. 1500 lub 1500.50.",
  amountTooHigh: "Kwota nie może przekraczać 9 999 999,99.",
  percentRange: "Wpisz wartość procentową większą od 0 i nie większą niż 100, np. 12.5.",
  levelNeedsLanguage: "Wybierz język dla tego poziomu.",
  levelRange: "Wybierz poziom od A1 do C2.",
  yearsRange: "Wpisz liczbę lat od 0 do 50.",
  daysRange: "Wpisz liczbę dni od 0 do 365.",
  leadWeeksRange: "Wpisz liczbę tygodni od 1 do 104.",
  assignmentWeeksRange: "Wpisz liczbę tygodni od 1 do 260.",
  termRequired: {
    guaranteeDays: "Wpisz okres gwarancji w dniach, 0, jeśli go nie ma.",
    assignmentWeeks: "Wpisz, ile tygodni trwa skierowanie.",
  },
  tooLong: {
    timeline: (max: number) => `Harmonogram może mieć najwyżej ${formatCount(max, "pl")} znaków.`,
    certificates: (max: number) => `Certyfikaty i testy mogą mieć najwyżej ${formatCount(max, "pl")} znaków.`,
    notes: (max: number) => `Uwagi mogą mieć najwyżej ${formatCount(max, "pl")} znaków.`,
    reason: (max: number) => `Powód może mieć najwyżej ${formatCount(max, "pl")} znaków.`,
    note: (max: number) => `Notatka może mieć najwyżej ${formatCount(max, "pl")} znaków.`,
  },
  documentTooLarge: "Wybierz plik PDF o rozmiarze do 15 MB.",
  documentNotPdf: "Wybierz plik PDF.",
  documentName: "Zmień nazwę pliku na od 5 do 120 znaków, zakończoną na .pdf, bez ukośników.",
} satisfies Translation<typeof en>;
