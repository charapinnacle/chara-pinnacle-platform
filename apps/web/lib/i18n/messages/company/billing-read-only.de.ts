import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-read-only";

export default {
  ended: "Ihr Abonnement ist beendet. Frühere Bewerber bleiben lesbar, Änderungen an ihnen erfordern einen aktiven Tarif.",
  choosePlan: "Tarif wählen",
} satisfies Translation<typeof en>;
