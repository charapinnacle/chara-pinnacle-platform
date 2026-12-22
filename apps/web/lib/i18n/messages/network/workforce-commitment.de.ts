import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-commitment";

export default {
  label: "Wir verlangen von Arbeitskräften keine Vermittlungsgebühren oder damit verbundenen Kosten",
  required: "Bitte bestätigen Sie die Verpflichtung, um fortzufahren.",
  workersNeverPay: `Arbeitskräfte zahlen nie Gebühren, um über ${BRAND_NAME} eine Stelle zu bekommen`,
  blocked: {
    ownerOutdated:
      "Die Verpflichtung „Arbeitgeber zahlt“ hat sich geändert. Akzeptieren Sie die aktualisierte Fassung, damit Ihr Unternehmen wieder Angebote auf Personalaufträge abgeben und Kandidaten vorschlagen kann.",
    owner:
      "Akzeptieren Sie die Verpflichtung „Arbeitgeber zahlt“, damit Ihr Unternehmen Angebote auf Personalaufträge abgeben und Kandidaten vorschlagen kann.",
    memberOutdated:
      "Ihr Inhaber muss die aktualisierte Verpflichtung akzeptieren, bevor Sie Angebote auf Personalaufträge abgeben oder Kandidaten vorschlagen können.",
    member:
      "Ihr Inhaber muss die Verpflichtung „Arbeitgeber zahlt“ akzeptieren, bevor Sie Angebote auf Personalaufträge abgeben oder Kandidaten vorschlagen können.",
  },
  draft: "Entwurf",
  version: (version: number, date: string) => `Version ${version} · ${date}`,
  whatChanged: "Was sich geändert hat:",
  fullTextOf: (title: string) => `des Dokuments „${title}“ (öffnet in neuem Tab)`,
  failureTitle: "Die Verpflichtung konnte nicht akzeptiert werden",
  saving: "Wird gespeichert...",
  accept: "Verpflichtung akzeptieren",
  acceptAndContinue: "Akzeptieren und fortfahren",
  accepted: "Verpflichtung akzeptiert",
  acceptedDescription: "Ihr Unternehmen kann wieder Angebote auf Personalaufträge abgeben und Kandidaten vorschlagen.",
  reviewAndAccept: "Prüfen und akzeptieren",
  changedTitle: "Die Verpflichtung „Arbeitgeber zahlt“ hat sich geändert",
  acceptTitle: "Akzeptieren Sie die Verpflichtung „Arbeitgeber zahlt“",
  meta: (title: string, version: number, date: string) => `${title}, Version ${version} · ${date}`,
  metaDraft: (title: string, version: number, date: string) =>
    `${title}, Version ${version} · ${date} · Entwurf – noch nicht von der Rechtsberatung freigegeben`,
  untilAccepted: "Bis Sie sie akzeptieren, kann Ihr Unternehmen keine Angebote auf Personalaufträge abgeben und keine Kandidaten vorschlagen.",
  notNow: "Nicht jetzt",
  releaseOff: "Die Registrierung für Personalvermittler und Zeitarbeitsunternehmen ist derzeit nicht geöffnet.",
  suspended: "Diese Organisation ist gesperrt, daher kann die Verpflichtung nicht akzeptiert werden.",
  changed: "Die Verpflichtung hat sich geändert, seit diese Seite geöffnet wurde. Laden Sie die Seite neu, um die aktuelle Fassung zu lesen.",
} satisfies Translation<typeof en>;
