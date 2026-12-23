import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./consents";

export default {
  useAs: (brand: string) => `Ich möchte ${brand} nutzen als`,
  createMyAccount: "Mein Konto erstellen",
  tryAgain: "Erneut versuchen",
  saveFailed: "Dieser Schritt konnte nicht gespeichert werden. Versuchen Sie es erneut.",
  agreement: {
    accept: "Ich akzeptiere: ",
    read: "ich habe gelesen: ",
    listComma: ", ",
    and: " und ",
    clauseComma: "; ",
    clauseAnd: "; ",
    age: "ich bestätige, dass ich mindestens 18 Jahre alt bin",
  },
  ageConfirmation: "Ich bestätige, dass ich mindestens 18 Jahre alt bin.",
  agreementRequired: "Akzeptieren Sie die Vereinbarungen, um ein Konto zu erstellen.",
  documentChanged: "Ein rechtliches Dokument wurde geändert. Laden Sie die Seite neu, um die aktuelle Fassung zu sehen.",
  acceptDocument: (title: string) => `Ich akzeptiere das Dokument „${title}“`,
  readDocument: (title: string) => `Ich habe das Dokument „${title}“ gelesen`,
  acceptRequired: (title: string) => `Akzeptieren Sie das Dokument „${title}“, um fortzufahren.`,
  readRequired: (title: string) => `Bestätigen Sie, dass Sie das Dokument „${title}“ gelesen haben, um fortzufahren.`,
  ageRequired: "Bestätigen Sie, dass Sie mindestens 18 Jahre alt sind, um ein Konto zu erstellen.",
  version: (version: string, date: string) => `Version ${version} · ${date}`,
  fullTextOf: (title: string) => `des Dokuments „${title}“ (öffnet in neuem Tab)`,
  partnerDraftNotice:
    "Entwurf - noch nicht von der Rechtsberatung freigegeben. Einige der folgenden Partnerdokumente sind Entwürfe; Sie akzeptieren die angezeigte Fassung.",
  englishOnly: "Die Dokumente liegen auf Englisch vor. Verbindlich ist der englische Text.",
  saving: "Wird gespeichert...",
  couldNotSave: "Ihre Antwort konnte nicht gespeichert werden",
  couldNotSetUp: "Ihr Konto konnte nicht eingerichtet werden",
  notSetUpYet: "Ihr Konto konnte noch nicht eingerichtet werden.",
  updatedTitle: "Aktualisierte Dokumente",
  changedHeading: "Unsere Dokumente haben sich geändert",
  changedLead: "Akzeptieren Sie die aktuelle Fassung jedes der folgenden Dokumente, um fortzufahren.",
  acceptAndContinue: "Akzeptieren und fortfahren",
} satisfies Translation<typeof en>;
