import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./audit";

export default {
  title: "Auditní protokol",
  intro: "Všechny administrativní akce, od nejnovějších. Časy jsou v UTC.",
  fields: {
    actor: "Aktér (ID uživatele)",
    action: "Akce",
    actionHint: "Například user.suspend",
    entityType: "Typ entity",
    entityTypeHint: "Například profile",
    entityId: "ID entity",
    from: "Od (UTC)",
    to: "Do (UTC)",
  },
  empty: "Žádné odpovídající záznamy auditu",
  loadFailed: "Auditní protokol se nepodařilo načíst",
  caption: "Auditní protokol, od nejnovějších",
  columns: ["Čas", "Aktér", "Akce", "Entita", "Důvod", "Požadavek"],
  system: "Systém",
  backgroundJob: (jobId: string) => `úloha ${jobId}`,
} satisfies Translation<typeof en>;
