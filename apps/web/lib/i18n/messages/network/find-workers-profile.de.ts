import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-profile";

export default {
  title: "Profil der Arbeitskraft",
  refusals: {
    plan: "Vollständige Profile von Arbeitskräften sind Teil der kostenpflichtigen Tarife mit Arbeitskräftesuche.",
    rate_limited: "In kurzer Zeit wurden zu viele Profile geöffnet. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
    direct_hiring_blocked:
      "Die direkte Einstellung aus dem Land dieser Arbeitskraft in Ihr Land ist nicht erlaubt, daher wird das vollständige Profil nicht angezeigt.",
    direct_hiring_partner_required:
      "Für eine Einstellung aus dem Land dieser Arbeitskraft in Ihr Land ist ein lizenzierter Personalvermittler nötig, daher wird das vollständige Profil nicht angezeigt.",
  },
  cannotOpen: "Dieses Profil kann nicht geöffnet werden.",
  seePlans: "Tarife ansehen",
  availableNow: "Sofort verfügbar",
  availableFrom: (date: string) => `Verfügbar ab ${date}`,
  notAvailable: "Nicht verfügbar",
  notice:
    "Diese Arbeitskraft zeigt Unternehmen ihr vollständiges Profil. Ihr Aufruf und jeder Download erscheinen im Zugriffsprotokoll der Arbeitskraft. Verwenden Sie diese Angaben nur für die Personalgewinnung.",
  overview: "Überblick",
  employmentHistory: "Beruflicher Werdegang",
  education: "Ausbildung",
  training: "Weiterbildungen und Qualifikationen",
  workAuthorisation: "Arbeitserlaubnis",
  documents: "Dokumente",
  occupation: "Beruf",
  experience: "Berufserfahrung",
  availability: "Verfügbarkeit",
  wantsToWorkIn: "Möchte arbeiten in",
  skills: "Fähigkeiten",
  languages: "Sprachen",
  years: (years: number) => plural("de", years, { one: `${years} Jahr`, other: `${years} Jahre` }),
  until: (date: string) => `bis ${date}`,
  noDocuments: "Diese Arbeitskraft hat noch keinen Lebenslauf und kein Zertifikat hochgeladen.",
  cv: "Lebenslauf",
  certificate: "Zertifikat",
  document: {
    unavailable: "Dieses Dokument ist nicht mehr verfügbar.",
    notScanned: "Diese Datei wird noch geprüft und kann noch nicht geöffnet werden.",
  },
} satisfies Translation<typeof en>;
