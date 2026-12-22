import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./page-errors";

export default {
  applications: "Nie udało się wczytać twoich aplikacji",
  following: "Nie udało się wczytać obserwowanych firm",
  apply: "Nie udało się wczytać formularza aplikacji",
  saved: "Nie udało się wczytać zapisanych ofert pracy",
} satisfies Translation<typeof en>;
