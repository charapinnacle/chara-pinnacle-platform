import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  checkValue: "Sprawdź tę wartość.",
  notAllowed: "Nie możesz tworzyć ani edytować ofert pracy tej firmy.",
  notFound: "Nie znaleziono tej oferty pracy.",
  filled: "Obsadzona oferta pracy jest ostateczna i nie można jej zmienić.",
  tooManyChanges: "Dzisiaj wprowadzono zbyt wiele zmian. Spróbuj ponownie jutro.",
  salaryTerms: "Gdy podajesz wynagrodzenie, wybierz walutę i okres wynagrodzenia.",
  changedElsewhere: "Ktoś inny zmienił tę ofertę pracy, odśwież stronę.",
  changedElsewhereNow: (status: string) => `Ktoś inny zmienił tę ofertę pracy, odśwież stronę. Obecny status: ${status}.`,
  limitReached: "Osiągnięto limit otwartych ofert w twoim planie. Wstrzymaj lub zamknij ofertę, aby zwolnić miejsce.",
  allowanceUsed: "Wszystkie bezpłatne oferty w twoim planie są już opublikowane. Zmień plan na wyższy, aby publikować więcej.",
  statusNotAllowed: "Nie możesz zmieniać statusu tej oferty pracy.",
} satisfies Translation<typeof en>;
