import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./appeal-decision";

export default {
  words: {
    uphold: { open: "Potvrdit rozhodnutí", title: "Potvrdit rozhodnutí", confirm: "Potvrdit rozhodnutí", done: "Rozhodnutí je potvrzeno" },
    restore: { open: "Zrušit rozhodnutí", title: "Zrušit rozhodnutí", confirm: "Zrušit rozhodnutí", done: "Rozhodnutí je zrušeno" },
  },
  nothingChanges: "Nic se nemění; rozhodnutí zůstává v platnosti.",
  statementOfReasons: "Odůvodnění",
  reasonHint: (counter: string) => `Povinné, 10 až 2000 znaků. ${counter}. Osoba, která se odvolala, ho obdrží spolu s výsledkem.`,
  failure: "Rozhodnutí o odvolání se neuložilo",
} satisfies Translation<typeof en>;
