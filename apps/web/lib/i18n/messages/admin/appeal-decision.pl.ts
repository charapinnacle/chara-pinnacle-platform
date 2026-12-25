import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./appeal-decision";

export default {
  words: {
    uphold: { open: "Utrzymaj decyzję", title: "Utrzymaj decyzję", confirm: "Utrzymaj decyzję", done: "Decyzja została utrzymana" },
    restore: { open: "Uchyl decyzję", title: "Uchyl decyzję", confirm: "Uchyl decyzję", done: "Decyzja została uchylona" },
  },
  nothingChanges: "Nic się nie zmienia; decyzja pozostaje w mocy.",
  statementOfReasons: "Uzasadnienie",
  reasonHint: (counter: string) => `Wymagane, od 10 do 2000 znaków. ${counter}. Osoba, która złożyła odwołanie, otrzyma je wraz z wynikiem.`,
  failure: "Nie zapisano decyzji w sprawie odwołania",
} satisfies Translation<typeof en>;
