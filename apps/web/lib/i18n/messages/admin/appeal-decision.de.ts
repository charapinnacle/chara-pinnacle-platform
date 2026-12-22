import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./appeal-decision";

export default {
  words: {
    uphold: { open: "Entscheidung bestätigen", title: "Entscheidung bestätigen", confirm: "Entscheidung bestätigen", done: "Die Entscheidung ist bestätigt" },
    restore: { open: "Entscheidung aufheben", title: "Entscheidung aufheben", confirm: "Entscheidung aufheben", done: "Die Entscheidung ist aufgehoben" },
  },
  nothingChanges: "Es ändert sich nichts; die Entscheidung bleibt bestehen.",
  statementOfReasons: "Begründung",
  reasonHint: (counter: string) =>
    `Pflichtfeld, 10 bis 2000 Zeichen. ${counter} verwendet. Die Person, die Widerspruch eingelegt hat, erhält sie mit dem Ergebnis.`,
  failure: "Die Entscheidung über den Widerspruch wurde nicht gespeichert",
} satisfies Translation<typeof en>;
