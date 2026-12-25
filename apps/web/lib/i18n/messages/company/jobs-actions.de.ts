import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  checkValue: "Prüfen Sie diesen Wert.",
  notAllowed: "Sie dürfen für dieses Unternehmen keine Stellen anlegen oder bearbeiten.",
  notFound: "Diese Stelle wurde nicht gefunden.",
  filled: "Eine besetzte Stelle ist endgültig und kann nicht mehr geändert werden.",
  tooManyChanges: "Heute wurden zu viele Änderungen vorgenommen. Versuchen Sie es morgen erneut.",
  salaryTerms: "Wählen Sie eine Währung und einen Gehaltszeitraum, wenn Sie ein Gehalt angeben.",
  changedElsewhere: "Diese Stelle wurde von jemand anderem geändert, laden Sie die Seite neu.",
  changedElsewhereNow: (status: string) => `Diese Stelle wurde von jemand anderem geändert, laden Sie die Seite neu. Aktueller Status: ${status}.`,
  limitReached: "Das Limit Ihres Tarifs für offene Stellen ist erreicht. Pausieren oder schließen Sie eine Stelle, um Platz zu schaffen.",
  allowanceUsed: "Alle kostenlosen Stellen Ihres Tarifs sind veröffentlicht. Upgraden Sie Ihren Tarif, um weitere zu veröffentlichen.",
  statusNotAllowed: "Sie dürfen den Status dieser Stelle nicht ändern.",
} satisfies Translation<typeof en>;
