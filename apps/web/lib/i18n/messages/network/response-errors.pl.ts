import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-errors";

export default {
  myResponses: "Nie udało się wczytać twoich odpowiedzi",
  response: "Nie udało się wczytać odpowiedzi",
  responses: "Nie udało się wczytać odpowiedzi",
  compared: "Nie udało się porównać odpowiedzi",
} satisfies Translation<typeof en>;
