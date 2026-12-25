import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./audit";

export default {
  title: "Audit-Protokoll",
  intro: "Jede administrative Aktion, neueste zuerst. Die Zeiten sind in UTC.",
  fields: {
    actor: "Akteur (Nutzer-ID)",
    action: "Aktion",
    actionHint: "Zum Beispiel user.suspend",
    entityType: "Entitätstyp",
    entityTypeHint: "Zum Beispiel profile",
    entityId: "Entitäts-ID",
    from: "Von (UTC)",
    to: "Bis (UTC)",
  },
  empty: "Keine passenden Audit-Einträge",
  loadFailed: "Das Audit-Protokoll konnte nicht geladen werden",
  caption: "Audit-Protokoll, neueste zuerst",
  columns: ["Zeit", "Akteur", "Aktion", "Entität", "Grund", "Anfrage"],
  system: "System",
  backgroundJob: (jobId: string) => `Job ${jobId}`,
} satisfies Translation<typeof en>;
