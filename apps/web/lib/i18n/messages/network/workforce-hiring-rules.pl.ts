import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-hiring-rules";

export default {
  errors: {
    chooseCountry: "Wybierz kraj",
    enterNotice: "Wpisz komunikat.",
    noticeTooShort: (min: number) => `Napisz komunikat o długości co najmniej ${min} znaków`,
    noticeTooLong: (max: number) => `Komunikat może mieć najwyżej ${formatCount(max, "pl")} znaków`,
    noticeOneParagraph: "Napisz komunikat jako jeden akapit bez podziałów wierszy.",
    enterReference: "Wpisz sygnaturę opinii prawnej.",
    referenceTooLong: (max: number) => `Sygnatura może mieć najwyżej ${max} znaków`,
    referenceOneLine: "Wpisz sygnaturę w jednym wierszu.",
    chooseRule: "Wybierz regułę.",
    otherDestination: "Wybierz kraj docelowy inny niż kraj pochodzenia albo wszystkie kraje docelowe.",
    reasonRange: "Podaj powód o długości od 10 do 500 znaków.",
    noticeRange: (min: number, max: number) => `Napisz komunikat o długości od ${min} do ${formatCount(max, "pl")} znaków`,
    referenceRange: (max: number) => `Wpisz sygnaturę o długości od 1 do ${max} znaków`,
    alreadyDeleted: "Ta reguła została już usunięta.",
  },
  unchanged: "Nic się nie zmieniło. Aby odnotować przegląd, zaktualizuj sygnaturę opinii prawnej.",
} satisfies Translation<typeof en>;
