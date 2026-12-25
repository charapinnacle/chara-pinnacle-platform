import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  applyNow: "Jetzt bewerben",
  saveJob: "Stelle speichern",
  saved: "Gespeichert",
  savedToast: "Stelle gespeichert",
  removedToast: "Stelle aus Ihren gespeicherten Stellen entfernt",
  notChanged: "Ihre gespeicherten Stellen wurden nicht geändert",
} satisfies Translation<typeof en>;
