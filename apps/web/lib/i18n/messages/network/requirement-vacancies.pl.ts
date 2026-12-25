import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-vacancies";

export default {
  button: "Utwórz oferty pracy do bezpośrednich aplikacji",
  failure: "Oferty pracy nie zostały utworzone",
  created: (count: number) => `Utworzone szkice ofert pracy: ${formatCount(count, "pl")}. Sprawdź i opublikuj każdy z nich.`,
  askTitle: "Utworzyć więcej ofert pracy?",
  more: (linked: number, occupations: number) =>
    `To zapotrzebowanie ma już powiązane oferty pracy: ${formatCount(linked, "pl")}. Zostaną dodane szkice ofert: ${formatCount(occupations, "pl")}, po jednym na zawód.`,
  cancel: "Anuluj",
  create: "Utwórz oferty pracy",
} satisfies Translation<typeof en>;
