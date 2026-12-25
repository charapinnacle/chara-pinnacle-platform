import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./apply-form";

export default {
  failureTitle: "Ihre Bewerbung konnte nicht gesendet werden",
  coverNote: "Anschreiben (optional)",
  documents: "Zu teilende Dokumente",
  noDocuments: "Sie haben noch keine Dokumente. Sie können sich trotzdem bewerben oder <link>zuerst Dokumente hinzufügen</link>.",
  consent: (employer: string) => `Ich bin damit einverstanden, die ausgewählten Dokumente für diese Bewerbung mit ${employer} zu teilen`,
  submitting: "Wird gesendet",
  submit: "Bewerbung absenden",
  crossBorder:
    "Grenzüberschreitende Einstellungen können rechtlichen Anforderungen unterliegen, etwa Arbeitserlaubnissen und Visa. Prüfen Sie, was für Sie und das Land des Arbeitgebers gilt, bevor Sie ein Angebot annehmen.",
  errors: {
    coverNoteTooLong: (max: number) => `Das Anschreiben darf höchstens ${max} Zeichen lang sein`,
    tooManyDocuments: (max: number) => `Wählen Sie höchstens ${max} ${plural("de", max, { one: "Dokument", other: "Dokumente" })} aus`,
    consentRequired: "Bestätigen Sie, dass Sie der Weitergabe der ausgewählten Dokumente zustimmen.",
  },
  hiringRules: {
    region: "Einstellungsregeln für Ihr Land",
    headings: {
      licensed_partner_required: "Bewerben Sie sich über einen lizenzierten Vermittlungspartner",
      blocked: "Direkte Bewerbungen sind aus Ihrem Land nicht möglich",
    },
    findLicensedPartners: "Lizenzierte Vermittlungspartner finden",
  },
  notAccepting: "Für diese Stelle werden keine Bewerbungen mehr angenommen",
  findVacancies: "Stellen finden",
} satisfies Translation<typeof en>;
