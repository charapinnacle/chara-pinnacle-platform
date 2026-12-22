import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-answer";

export default {
  notApproved: "Der Anfrage wurde nicht zugestimmt",
  approved: "Anfrage zugestimmt",
  canNowRead: (recipient: string) => `${recipient} kann jetzt Ihr Profil sehen.`,
  employerCanNowRead: "Der Arbeitgeber kann jetzt Ihr Profil sehen.",
  whatShared: "Was geteilt wird",
  sharedProfile: "Ihr Profil: Name, Land, Beruf, Berufserfahrung, Kenntnisse, Sprachen, Verfügbarkeit und Arbeitserlaubnisse",
  sharedDocuments: "Nur die Dokumente, die Sie unten auswählen",
  notShared: "Ihre E-Mail-Adresse und Ihre anderen Dokumente werden nicht geteilt.",
  documentsLegend: "Zu teilende Dokumente (optional)",
  noDocuments: "Sie haben noch keine Dokumente. Sie können trotzdem zustimmen oder <link>zuerst Dokumente hinzufügen</link>.",
  consent: (recipient: string) =>
    `Ich stimme zu, mein Profil und die ausgewählten Dokumente für diesen Kandidatenvorschlag mit ${recipient} zu teilen, wie im <link>Hinweis zur Weitergabe</link> beschrieben`,
  consentEmployer:
    "Ich stimme zu, mein Profil und die ausgewählten Dokumente für diesen Kandidatenvorschlag mit dem Arbeitgeber zu teilen, wie im <link>Hinweis zur Weitergabe</link> beschrieben",
  approving: "Wird bestätigt",
  approveAndShare: "Zustimmen und teilen",
  cancel: "Abbrechen",
  notDeclined: "Die Anfrage wurde nicht abgelehnt",
  declineRequest: "Anfrage ablehnen",
  declineTitle: "Diese Anfrage ablehnen?",
  askedToSubmit: (partner: string, title: string) => `${partner} möchte Sie für ${title} vorschlagen.`,
  declineEffect: (partner: string) => `Mit dem Arbeitgeber wird nichts geteilt. ${partner} sieht, dass Sie abgelehnt haben.`,
  declined: "Anfrage abgelehnt",
  declining: "Wird abgelehnt",
  decline: "Ablehnen",
  notWithdrawn: "Der Kandidatenvorschlag wurde nicht zurückgezogen",
  withdrawSubmission: "Vorschlag zurückziehen",
  withdrawTitle: "Diesen Kandidatenvorschlag zurückziehen?",
  yourSubmission: (title: string) => `Ihr Kandidatenvorschlag für ${title}.`,
  withdrawEffect: "Der Arbeitgeber verliert sofort den Zugriff auf Ihr Profil und Ihre Dokumente. Dies kann nicht rückgängig gemacht werden.",
  withdrawn: "Kandidatenvorschlag zurückgezogen",
  withdrawing: "Wird zurückgezogen",
  withdraw: "Zurückziehen",
} satisfies Translation<typeof en>;
