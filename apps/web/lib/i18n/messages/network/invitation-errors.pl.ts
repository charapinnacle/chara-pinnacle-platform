import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-errors";

export default {
  invitationsNotLoaded: "Nie udało się wczytać zaproszeń",
  invitationNotLoaded: "Nie udało się wczytać zaproszenia",
  responseFormNotLoaded: "Nie udało się wczytać formularza odpowiedzi",
} satisfies Translation<typeof en>;
