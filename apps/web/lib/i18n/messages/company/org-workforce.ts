import { defineMessages } from "@/lib/i18n/messages";

// The section cards and tabs of the workforce profile, and the confirm of an availability listing.
export const orgWorkforceMessages = defineMessages({
  en: {
    optional: "Optional",
    sectionsLabel: "Sections of the workforce profile",
    statusSr: { done: ", done", todo: ", needs your attention", optional: ", optional" },
    couldNotConfirm: "Could not confirm the listing",
    confirmed: (name: string) => `Listing confirmed: ${name}`,
    confirm: "Confirm",
  },
  lt: {
    optional: "Neprivaloma",
    sectionsLabel: "Darbo jėgos profilio skiltys",
    statusSr: { done: ", užpildyta", todo: ", reikia jūsų dėmesio", optional: ", neprivaloma" },
    couldNotConfirm: "Nepavyko patvirtinti skelbimo",
    confirmed: (name: string) => `Skelbimas patvirtintas: ${name}`,
    confirm: "Patvirtinti",
  },
  ar: {
    optional: "اختياري",
    sectionsLabel: "أقسام ملف القوى العاملة",
    statusSr: { done: "، مكتمل", todo: "، يحتاج إلى انتباهك", optional: "، اختياري" },
    couldNotConfirm: "تعذّر تأكيد الإعلان",
    confirmed: (name: string) => `تم تأكيد الإعلان: ${name}`,
    confirm: "تأكيد",
  },
  pl: {
    optional: "Opcjonalne",
    sectionsLabel: "Sekcje profilu kadrowego",
    statusSr: { done: ", gotowe", todo: ", wymaga twojej uwagi", optional: ", opcjonalne" },
    couldNotConfirm: "Nie udało się potwierdzić wpisu",
    confirmed: (name: string) => `Wpis potwierdzony: ${name}`,
    confirm: "Potwierdź",
  },
  cs: {
    optional: "Nepovinné",
    sectionsLabel: "Sekce profilu pracovní síly",
    statusSr: { done: ", hotovo", todo: ", vyžaduje vaši pozornost", optional: ", nepovinné" },
    couldNotConfirm: "Záznam se nepodařilo potvrdit",
    confirmed: (name: string) => `Záznam potvrzen: ${name}`,
    confirm: "Potvrdit",
  },
  de: {
    optional: "Optional",
    sectionsLabel: "Abschnitte des Personalprofils",
    statusSr: { done: ", erledigt", todo: ", erfordert Ihre Aufmerksamkeit", optional: ", optional" },
    couldNotConfirm: "Der Eintrag konnte nicht bestätigt werden",
    confirmed: (name: string) => `Eintrag bestätigt: ${name}`,
    confirm: "Bestätigen",
  },
});
