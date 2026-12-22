import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-geographies";

export default {
  servedQuestion: {
    recruitment_company: "Für welche Länder rekrutieren Sie?",
    staffing_company: "In welche Länder überlassen Sie Arbeitskräfte?",
  },
  servedDescription: {
    recruitment_company: "Die Länder, in denen Sie Arbeitskräfte an Arbeitgeber vermitteln.",
    staffing_company: "Die Länder, in denen Sie Arbeitgebern Arbeitskräfte überlassen.",
  },
  servedRequired: {
    recruitment_company: "Wählen Sie mindestens ein Land, für das Sie rekrutieren.",
    staffing_company: "Wählen Sie mindestens ein Land, in das Sie Arbeitskräfte überlassen.",
  },
  sourcesRequired: "Wählen Sie mindestens ein Land, aus dem Sie Arbeitskräfte gewinnen.",
  countriesFromList: "Wählen Sie Länder aus der Liste.",
  failureTitle: "Ihre Länder konnten nicht gespeichert werden",
  countryPlaceholder: "Land eingeben",
  noMatchingCountry: "Kein passendes Land",
  noCountries: "Noch keine Länder ausgewählt.",
  saved: "Länder gespeichert",
  basedIn: "Wo ist Ihr Sitz?",
  fromCompanyDetails: "Aus Ihren Unternehmensdaten.",
  sourcesQuestion: "Woher gewinnen Sie Arbeitskräfte?",
  sourcesDescription: "Die Länder, aus denen Ihre Arbeitskräfte kommen.",
  countriesStep: "Länder",
  overPlan: (used: number, limit: number, plan: string) =>
    `${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "bedienten Land", other: "bedienten Ländern" })} in Ihrem Tarif ${plan}.`,
  overUnnamedPlan: (used: number, limit: number) =>
    `${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "bedienten Land", other: "bedienten Ländern" })} in Ihrem Tarif.`,
  notEnforced:
    "Tariflimits werden noch nicht durchgesetzt, daher können Sie diese Länder speichern. Sobald sie gelten, können Sie kein Land hinzufügen, bis Sie wieder innerhalb Ihres Tarifs liegen. <link>Tarife vergleichen</link>",
  saving: "Wird gespeichert...",
  continue: "Weiter",
  save: "Länder speichern",
  licencePrompt: (country: string) => `Für ${country} ist eine Lizenz für Angebote auf Personalaufträge erforderlich. Jetzt Ihre Lizenz hinzufügen?`,
  addLicence: (country: string) => `Lizenz hinzufügen<sr> für ${country}</sr>`,
  later: (country: string) => `Später<sr>, die Lizenz für ${country}</sr>`,
  releaseOff: "Die Registrierung für Personalvermittler und Zeitarbeitsunternehmen ist derzeit nicht geöffnet.",
  suspended: "Diese Organisation ist gesperrt, daher können ihre Länder nicht geändert werden.",
} satisfies Translation<typeof en>;
