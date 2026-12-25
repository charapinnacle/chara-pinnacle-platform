import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review-controls";

export default {
  checklist: "Prüfliste",
  staffChecks: {
    legalEntity: "Rechtsträger stimmt mit öffentlichem Register überein",
    website: "Website gehört zum Unternehmen",
    licences: "Lizenzen geprüft",
  },
  checklistRequired: "Haken Sie jeden Punkt der Prüfliste ab, bevor Sie freigeben.",
  decisions: {
    approve: {
      open: "Freigeben und listen",
      title: "Partner listen",
      confirm: "Partner listen",
      audience: "Wird im Prüfprotokoll gespeichert. Das Unternehmen erfährt, dass es gelistet ist, ohne diesen Grund.",
    },
    request_info: {
      open: "Informationen anfordern",
      title: "Informationen anfordern",
      confirm: "Anfrage senden",
      audience: "Das Unternehmen liest diese Nachricht zusammen mit dem Schritt, der wieder geöffnet wird.",
    },
    decline: {
      open: "Ablehnen",
      title: "Partner ablehnen",
      confirm: "Partner ablehnen",
      audience: "Das Unternehmen liest diese Begründung. Eine Ablehnung ist endgültig.",
    },
  },
  notSaved: "Die Entscheidung wurde nicht gespeichert",
  stepToReopen: "Wieder zu öffnender Schritt",
  chooseAStep: "Schritt wählen",
  messageToCompany: "Nachricht an das Unternehmen",
  reasonRequired: (max: number) => `Pflichtfeld, 10 bis ${max} Zeichen.`,
  couldNotOpenFile: "Die Datei konnte nicht geöffnet werden",
  fileOpening: "Die Datei wird geöffnet",
  openEvidence: "Nachweis öffnen",
  openEvidenceFor: (country: string) => `Nachweis für ${country} öffnen`,
} satisfies Translation<typeof en>;
