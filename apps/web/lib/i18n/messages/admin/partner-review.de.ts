import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review";

export default {
  infoSteps: {
    company: "Unternehmensdaten",
    where_you_serve: "Wo Sie tätig sind und was Sie anbieten",
    commitments: "Verpflichtung „Arbeitgeber zahlt“",
    licences: "Lizenzen",
  },
  reviewUsuallyTakes: (days: number) =>
    `Eine Prüfung dauert in der Regel ${plural("de", days, { one: "einen Arbeitstag", other: `${days} Arbeitstage` })}.`,
  reviewChecks: ["Name und Registernummer Ihres Unternehmens", "Ihre Website", "Die von Ihnen angegebenen Lizenzen"],
  resubmitLabel: "Ich habe die Angaben aktualisiert, nach denen unser Team gefragt hat, oder geprüft, dass nichts geändert werden muss.",
  resubmitRequired: "Bestätigen Sie, dass Sie die Angaben aktualisiert haben, nach denen unser Team gefragt hat, oder dass nichts geändert werden muss.",
  chooseStep: "Wählen Sie den Schritt, der wieder geöffnet werden soll.",
  registrationClosed: "Die Registrierung für Personalvermittler und Zeitarbeitsunternehmen ist derzeit nicht geöffnet.",
  organizationSuspended: "Diese Organisation ist gesperrt und kann daher nicht zur Prüfung eingereicht werden.",
  missingFields: {
    legal_entity_identifier: "Geben Sie die Handelsregisternummer, USt-IdNr. oder eine andere Kennung Ihres Unternehmens an und reichen Sie erneut ein.",
    sources_from: "Wählen Sie mindestens ein Land, aus dem Sie Arbeitskräfte gewinnen, und reichen Sie erneut ein.",
    serves_market: "Wählen Sie mindestens ein Land, das Sie bedienen, und reichen Sie erneut ein.",
    occupations: "Wählen Sie mindestens einen Beruf, für den Sie vermitteln oder Arbeitskräfte überlassen, und reichen Sie erneut ein.",
    recruitment_type: "Wählen Sie Ihre Art der Vermittlung und reichen Sie erneut ein.",
    staffing_types: "Wählen Sie mindestens eine Art der Arbeitnehmerüberlassung und reichen Sie erneut ein.",
    employer_pays_commitment: "Der Inhaber muss die aktuelle Verpflichtung „Arbeitgeber zahlt“ akzeptieren, danach reichen Sie erneut ein.",
    agency_licence: "Fügen Sie eine gültige Lizenz für Ihre Vermittlungs- oder Zeitarbeitstätigkeit hinzu und reichen Sie erneut ein.",
    workforce_listing: "Geben Sie mindestens eine Gruppe von Arbeitskräften an, die Sie stellen können, und reichen Sie erneut ein.",
  },
} satisfies Translation<typeof en>;
