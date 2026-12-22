import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notifications";

export default {
  title: "Powiadomienia",
  description: "Informacje o twoim koncie i twojej pracy na platformie, od najnowszych.",
  settingsLink: "Ustawienia powiadomień",
  undeliverableTitle: "Nie udało się dostarczyć wiadomości e-mail na twój adres",
  undeliverableBody: "Sprawdź, czy twój adres e-mail jest poprawny. Dopóki się nie zmieni, powiadomienia są widoczne tylko tutaj.",
  loadError: "Nie udało się wczytać twoich powiadomień",
  notMarked: "Powiadomienia nie zostały oznaczone jako przeczytane",
  markedRead: "Oznaczono jako przeczytane",
  allMarkedRead: "Wszystkie powiadomienia oznaczono jako przeczytane",
  noMoreOnPage: "Na tej stronie nie ma więcej powiadomień",
  backToFirst: "Wróć do pierwszej strony",
  empty: "Nie masz jeszcze powiadomień",
  emptyDescription: "Tutaj pojawią się informacje o twoim koncie i twojej pracy na platformie.",
  unreadOnPage: (count: number) => `Nieprzeczytane na tej stronie: ${formatCount(count, "pl")}`,
  allRead: "Wszystko na tej stronie jest przeczytane",
  markAllRead: "Oznacz wszystkie jako przeczytane",
  older: "Starsze powiadomienia",
  unread: "Nieprzeczytane: ",
  markRead: "Oznacz jako przeczytane",
} satisfies Translation<typeof en>;
