import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-labels";

export default {
  types: { cv: "Lebenslauf", certificate: "Zertifikat" },
  expired: "Abgelaufen",
  expiresToday: "Läuft heute ab",
  expiresInDays: (days: number) => plural("de", days, { one: `Läuft in ${days} Tag ab`, other: `Läuft in ${days} Tagen ab` }),
  ready: "Bereit",
  rejected: "Datei abgelehnt: keine gültige PDF-, JPG- oder PNG-Datei, oder sie hat die Virenprüfung nicht bestanden",
  checking: "Datei wird geprüft",
  notFinished: "Hochladen nicht abgeschlossen",
  shareUnknown:
    "Wir konnten nicht prüfen, ob dieses Dokument geteilt ist. Falls ja, endet mit dem Löschen der Zugriff der Arbeitgeber auf alle damit geteilten Dokumente.",
  sharedWith: (count: number) =>
    plural("de", count, {
      one: `Dieses Dokument ist mit ${count} Bewerbung geteilt. Mit dem Löschen endet der Zugriff der Arbeitgeber auf alle darin geteilten Dokumente.`,
      other: `Dieses Dokument ist mit ${count} Bewerbungen geteilt. Mit dem Löschen endet der Zugriff der Arbeitgeber auf alle darin geteilten Dokumente.`,
    }),
} satisfies Translation<typeof en>;
