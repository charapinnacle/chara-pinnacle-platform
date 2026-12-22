import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./audit";

export default {
  title: "Dziennik audytu",
  intro: "Wszystkie działania administracyjne, od najnowszych. Czas podano w UTC.",
  fields: {
    actor: "Wykonawca (identyfikator użytkownika)",
    action: "Działanie",
    actionHint: "Na przykład user.suspend",
    entityType: "Typ obiektu",
    entityTypeHint: "Na przykład profile",
    entityId: "Identyfikator obiektu",
    from: "Od (UTC)",
    to: "Do (UTC)",
  },
  empty: "Brak pasujących wpisów audytu",
  loadFailed: "Nie udało się wczytać dziennika audytu",
  caption: "Dziennik audytu, od najnowszych",
  columns: ["Czas", "Wykonawca", "Działanie", "Obiekt", "Powód", "Żądanie"],
  system: "System",
  backgroundJob: (jobId: string) => `zadanie ${jobId}`,
} satisfies Translation<typeof en>;
