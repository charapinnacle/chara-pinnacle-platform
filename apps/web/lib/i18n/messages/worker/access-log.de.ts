import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./access-log";

export default {
  couldNotLoad: "Das Zugriffsprotokoll konnte nicht geladen werden",
  notLoaded: "Ihr Zugriffsprotokoll konnte nicht geladen werden",
  retry: "Erneut versuchen",
  previousPage: "Vorherige Seite",
  nextPage: "Nächste Seite",
  page: (page: number) => `Seite ${page}`,
  emptyTitle: "Noch keine Organisation hat Ihre Dokumente geöffnet",
  emptyDescription: "Wenn eine Organisation ein Dokument öffnet, das Sie mit einer Bewerbung geteilt haben, wird es hier aufgeführt.",
  formerOrganisation: "Eine ehemalige Organisation",
  deletedDocument: "Gelöschtes Dokument",
  fullProfile: "Ihr vollständiges Profil",
  purposes: {
    application_review: "Prüfung der Bewerbung",
    submission_review: "Kandidatenvorschlag",
    full_profile: "Vollständiges Profil in der Arbeitskräftesuche",
    full_profile_view: "Vollständiges Profil in der Arbeitskräftesuche",
  },
  caption: "Öffnungen Ihrer Dokumente durch Organisationen, neueste zuerst",
  columns: { organisation: "Organisation", document: "Dokument", dateTime: "Datum und Uhrzeit", purpose: "Zweck" },
  report: "Meldung",
  reportSuspicious: "Verdächtigen Zugriff melden",
  reportTarget: (document: string, organisation: string) => `(${document}, ${organisation})`,
} satisfies Translation<typeof en>;
