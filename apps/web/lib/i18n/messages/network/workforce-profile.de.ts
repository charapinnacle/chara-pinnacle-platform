import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-profile";

export default {
  title: "Personalprofil",
  description:
    "Arbeitgeber und Personalaufträge erreichen Sie über die Länder, in denen Sie tätig sind, und über Ihr Angebot. Sobald Ihr Unternehmen gelistet ist, kann jeder diese Angaben in Ihrem Profil sehen.",
  previewLink: "Vorschau Ihres öffentlichen Profils",
  boostLink: "Profil hervorheben",
  sections: {
    whereYouServe: "Wo Sie tätig sind",
    whatYouOffer: "Was Sie anbieten",
    licences: "Lizenzen",
    recruitingCapacity: "Rekrutierungskapazität",
    availableWorkforce: "Verfügbare Arbeitskräfte",
    standardTerms: "Standardkonditionen",
    trackRecord: "Erfolgsbilanz",
  },
  whereYouServeDescription: "Woher Ihre Arbeitskräfte kommen und wohin Sie sie vermitteln.",
  offerRecruitDescription: "Die Berufe, für die Sie rekrutieren, und wie Sie arbeiten.",
  offerSupplyDescription: "Die Berufe, die Sie bereitstellen, und wie Sie arbeiten.",
  licencesRecruitDescription: `Die Lizenz oder Registrierung, die Sie für jedes Land haben, in dem Sie rekrutieren. Bis die Prüfung verfügbar ist, nur für Mitarbeitende von ${BRAND_NAME} sichtbar.`,
  licencesSupplyDescription: `Die Lizenz oder Registrierung, die Sie für jedes Land haben, in dem Sie Arbeitskräfte überlassen. Bis die Prüfung verfügbar ist, nur für Mitarbeitende von ${BRAND_NAME} sichtbar.`,
  availabilityRecruitDescription: (days: number) =>
    `Die Kandidaten, die Sie je Beruf und Herkunftsland vorschlagen und rekrutieren können. Angemeldete Nutzer sehen jeden Eintrag, der in den letzten ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })} bestätigt wurde.`,
  availabilitySupplyDescription: (days: number) =>
    `Die bei Ihnen angestellten Arbeitskräfte, die Sie je Beruf und Herkunftsland überlassen können. Angemeldete Nutzer sehen jeden Eintrag, der in den letzten ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tagen" })} bestätigt wurde.`,
  termsDescription: "Die Gebühr, die Sie üblicherweise berechnen, angezeigt in Ihrem öffentlichen Profil. Jedes Angebot auf einen Personalauftrag nennt seine eigene Gebühr.",
  recordDescription: "Was Ihr Unternehmen bisher geleistet hat, in Ihrem öffentlichen Profil so angezeigt, wie Sie es angeben.",
  terms: {
    occupations: "Berufe",
    industries: "Branchen",
    languages: "Sprachen",
    recruitmentType: "Rekrutierungsart",
    supplyType: "Art der Überlassung",
    staffingTypes: "Arten der Überlassung",
    companySize: "Unternehmensgröße",
    yearFounded: "Gründungsjahr",
  },
  notGiven: "Noch nicht angegeben.",
  noTerms: "Keine Standardkonditionen angegeben",
  noRecord: "Keine Erfolgsbilanz angegeben",
  hires: (count: number) => `Einstellungen über ${BRAND_NAME}: ${formatCount(count, "de")}`,
  hiresNote: `(von ${BRAND_NAME} gezählt anhand der von Arbeitgebern ausgewählten Angebote)`,
  previewTitle: "Profilvorschau",
  previewPublic: "Vorschau – das ist Ihr öffentliches Profil. <link>Öffentliche Seite öffnen</link>",
  previewNotPublic: "Vorschau – nicht öffentlich. Arbeitgeber und Besucher sehen dieses Profil, sobald Ihr Unternehmen gelistet ist.",
  backToProfile: "Zurück zum Personalprofil",
} satisfies Translation<typeof en>;
