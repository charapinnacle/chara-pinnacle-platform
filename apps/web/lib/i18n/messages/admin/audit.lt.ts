import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./audit";

export default {
  title: "Audito žurnalas",
  intro: "Visi administravimo veiksmai, naujausi pirmi. Laikas nurodytas UTC.",
  fields: {
    actor: "Vykdytojas (naudotojo ID)",
    action: "Veiksmas",
    actionHint: "Pavyzdžiui, user.suspend",
    entityType: "Objekto tipas",
    entityTypeHint: "Pavyzdžiui, profile",
    entityId: "Objekto ID",
    from: "Nuo (UTC)",
    to: "Iki (UTC)",
  },
  empty: "Atitinkančių audito įrašų nėra",
  loadFailed: "Nepavyko įkelti audito žurnalo",
  caption: "Audito žurnalas, naujausi pirmi",
  columns: ["Laikas", "Vykdytojas", "Veiksmas", "Objektas", "Priežastis", "Užklausa"],
  system: "Sistema",
  backgroundJob: (jobId: string) => `užduotis ${jobId}`,
} satisfies Translation<typeof en>;
