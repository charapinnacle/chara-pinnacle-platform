import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-status";

export default {
  notChanged: "Der Status wurde nicht geändert",
  allowanceUsed: (planName: string, limit: number) => `Bei Ihrem Tarif ${planName} sind ${limit} von ${limit} kostenlosen Stellen veröffentlicht.`,
  openInUse: (planName: string, used: number, limit: number) => `Bei Ihrem Tarif ${planName} sind ${used} von ${limit} offenen Stellen belegt.`,
  notOpened: "Diese Stelle wurde nicht geöffnet.",
  makeRoom: "Pausieren oder schließen Sie eine andere Stelle, um Platz zu schaffen, oder <link>upgraden Sie Ihren Tarif</link>.",
  upgrade: "Tarif upgraden",
  stagesUnchanged: "Ihre Phasen ändern sich nicht. <link>Prüfen Sie die Bewerber dieser Stelle</link>, um jedem eine abschließende Rückmeldung zu geben.",
  cancel: "Abbrechen",
  listNotLoaded: "Die Stellen konnten nicht geladen werden",
} satisfies Translation<typeof en>;
