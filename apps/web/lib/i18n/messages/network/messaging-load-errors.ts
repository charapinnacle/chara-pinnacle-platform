import { defineMessages } from "@/lib/i18n/messages";

// The titles of the messaging pages that could not be read.
export const messagingLoadErrorMessages = defineMessages({
  en: { conversations: "Your conversations could not be loaded", conversation: "This conversation could not be loaded" },
  lt: { conversations: "Jūsų pokalbių nepavyko įkelti", conversation: "Šio pokalbio nepavyko įkelti" },
  ar: { conversations: "تعذّر تحميل محادثاتك", conversation: "تعذّر تحميل هذه المحادثة" },
  pl: { conversations: "Nie udało się wczytać twoich rozmów", conversation: "Nie udało się wczytać tej rozmowy" },
  cs: { conversations: "Vaše konverzace se nepodařilo načíst", conversation: "Tuto konverzaci se nepodařilo načíst" },
  de: { conversations: "Ihre Unterhaltungen konnten nicht geladen werden", conversation: "Diese Unterhaltung konnte nicht geladen werden" },
});
