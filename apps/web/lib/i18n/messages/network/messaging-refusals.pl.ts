import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-refusals";

export default {
  releaseOff: "Wiadomości są w tej chwili niedostępne.",
  send: {
    closed: "Ta rozmowa jest zamknięta dla nowych wiadomości.",
    orgSuspended: "Nie można wysyłać nowych wiadomości, dopóki organizacja w tej rozmowie jest zawieszona.",
    aal2Required: "Ponownie potwierdź weryfikację dwuetapową, a następnie wyślij wiadomość.",
    forbidden: "Nie możesz już wysyłać wiadomości w tej rozmowie.",
    rateLimited: "W krótkim czasie wysłano wiele wiadomości. Odczekaj minutę i wyślij tę wiadomość ponownie.",
    invalid: "Sprawdź wiadomość: jest pusta, za długa lub zawiera znaki specjalne.",
  },
  open: {
    closed: "Nie można już tu rozpocząć rozmowy.",
    orgSuspended: "Nie można rozpocząć rozmowy, dopóki organizacja jest zawieszona.",
    forbidden: "Nie możesz tu rozpocząć rozmowy.",
  },
  block: {
    alreadyClosed: "Ta rozmowa jest już zamknięta dla nowych wiadomości.",
    notBlocked: "Ta rozmowa nie jest zablokowana.",
    onlyBlocker: "Tylko osoba, która zablokowała tę rozmowę, może ją odblokować.",
    rateLimited: "Dziś wprowadzono wiele zmian. Spróbuj ponownie jutro.",
  },
} satisfies Translation<typeof en>;
