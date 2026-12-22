import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-ranking";

export default {
  jobOrders: {
    details:
      "Każda firma z katalogu widzi każde zlecenie rekrutacyjne w tej samej kolejności. Pełne zlecenie widzi, gdy obsługuje jeden z jego krajów docelowych, podaje jeden z jego zawodów, a jej plan obejmuje zlecenia rekrutacyjne; w przeciwnym razie widzi tylko tytuł, kraj docelowy i liczbę pracowników oraz informację, czego jej brakuje. Decyduje to o tym, ile firma widzi, nigdy o kolejności.",
    payment: "Żaden pracodawca nie może zapłacić za wyższą pozycję zlecenia, a plan przeglądającej firmy nigdy nie zmienia kolejności.",
  },
  findEmployers: {
    order:
      "Najpierw pojawiają się wyniki z najnowszą aktywnością: dla pracodawcy najnowsza publikacja zlecenia rekrutacyjnego lub oferty pracy na jego publicznej stronie; dla zlecenia wyświetlanego osobno – jego publikacja.",
    payment: "Żaden pracodawca nie może zapłacić za wyższą pozycję, a plan wyszukującej firmy decyduje tylko o tym, z jakich filtrów może korzystać, nigdy o kolejności.",
  },
  findWorkers: {
    score:
      "Wynik dopasowania: jeden punkt za każde pole, w którym znaleziono twoje słowo kluczowe (zawód, nagłówek, umiejętności), i jeden punkt za każdą wybraną przez ciebie umiejętność, którą podaje pracownik. Bez słowa kluczowego i umiejętności każdy pracownik ma ten sam wynik.",
    updated: "Ostatni raz, gdy pracownik zmienił pole widoczne na jego karcie, od najnowszego.",
    never:
      "Żadna cecha, taka jak płeć, wiek, obywatelstwo, religia czy zdrowie, nie jest filtrem ani nie wpływa na kolejność. To, czy twoja organizacja płaci, i jej plan decydują tylko o tym, z jakich filtrów może korzystać, nigdy o kolejności; pracownicy nigdy nie płacą.",
  },
} satisfies Translation<typeof en>;
