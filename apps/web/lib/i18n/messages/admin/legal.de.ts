import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./legal";

export default {
  title: "Rechtliche Dokumente",
  filter: "Rechtliche Dokumente filtern",
  documents: "Dokumente",
  applyFilter: "Filter anwenden",
  groups: { all: "Alle Dokumente", partner: "Partnernetzwerk" },
  currentTitle: "Aktuelle Versionen",
  currentDescription: "Version 0 ist der Entwurfsplatzhalter, bis der erste freigegebene Text veröffentlicht ist.",
  caption: "Aktuelle Versionen der rechtlichen Dokumente",
  columns: ["Dokument", "Titel", "Version", "Status", "Veröffentlicht", "Auf der aktuellen Version", "Neue Version"],
  draft: "Entwurf",
  approved: "Freigegeben",
  published: "Veröffentlicht",
  notInSignUp: "In keiner Registrierungsliste",
  publish: (slug: string) => `Veröffentlichen<sr>: neue Version von ${slug}</sr>`,
  publishTitle: "Neue Version veröffentlichen",
  publishDescription:
    "Die neue Version ist sofort öffentlich. Alle, die das Dokument akzeptiert haben, erhalten eine E-Mail; eine neue Version eines Vertrags muss außerdem bei der nächsten Anmeldung erneut akzeptiert werden, über die Datenschutzerklärung wird nur informiert.",
  audiences: {
    worker: "Arbeitskräfte",
    company: "Arbeitgeber",
    recruitment_company: "Personalvermittler",
    staffing_company: "Zeitarbeitsunternehmen",
    "org:recruitment_company": "Organisationen von Personalvermittlern",
    "org:staffing_company": "Organisationen von Zeitarbeitsunternehmen",
  },
  acceptance: (audience: string, accepted: number, total: number) => `${audience}: ${formatCount(accepted, "de")} von ${formatCount(total, "de")}`,
  exportAll: "Alle Versionen exportieren",
  exportFailed: "Der Export ist fehlgeschlagen",
  exported: "Der Export wurde heruntergeladen",
  form: {
    failure: "Das Dokument wurde nicht veröffentlicht",
    publishedVersion: (version: number) => `Version ${version} veröffentlicht`,
    document: (slug: string) => `Dokument ${slug}`,
    slug: "Dokumentname",
    slugHint: "Kleinbuchstaben, Ziffern und Bindestriche, zum Beispiel privacy-policy. Ein neuer Name beginnt mit Version 1.",
    title: "Titel",
    body: "Text des Dokuments",
    changeSummary: "Zusammenfassung der Änderung",
    changeSummaryHint:
      "Pflichtfeld, 10 bis 1000 Zeichen. Alle, die das Dokument akzeptiert haben, erhalten diesen Text per E-Mail. Verträge müssen bei der nächsten Anmeldung erneut akzeptiert werden; über die Datenschutzerklärung wird nur informiert.",
    isDraft:
      "Dieser Text ist ein Entwurf: Die Rechtsberatung hat ihn noch nicht freigegeben. Die Seite zeigt einen Entwurfshinweis. Ein Entwurf wird sofort zur aktuellen Version und fordert alle, die das Dokument akzeptiert haben, zur erneuten Zustimmung auf. Veröffentlichen Sie Entwürfe daher nur für Dokumente, die noch niemand akzeptiert hat.",
    submit: "Neue Version veröffentlichen",
  },
  overview: {
    manage: "Rechtliche Dokumente verwalten",
    version: (version: number) => `Version ${version}`,
  },
} satisfies Translation<typeof en>;
