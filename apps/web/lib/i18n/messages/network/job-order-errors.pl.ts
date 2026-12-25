import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-order-errors";

export default {
  jobOrders: "Nie udało się wczytać zleceń rekrutacyjnych",
  jobOrder: "Nie udało się wczytać zlecenia rekrutacyjnego",
  responseForm: "Nie udało się wczytać formularza odpowiedzi",
  page: "Nie udało się wczytać strony",
} satisfies Translation<typeof en>;
