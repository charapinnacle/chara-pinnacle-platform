import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./forms";

export default {
  countOf: (count: string, limit: string, noun: string) => `${count} von ${limit} ${noun}`,
  characterCount: (used: number, max: number) => `${formatCount(used, "de")} von ${formatCount(max, "de")} Zeichen`,
  noMatch: "Kein Treffer",
  showOptions: (label: string) => `Optionen für ${label} anzeigen`,
  remove: (name: string) => `${name} entfernen`,
  selectDate: "Datum auswählen",
  noDateChosen: "Kein Datum gewählt",
  chooseDate: "Datum wählen",
  previousMonth: "Vorheriger Monat",
  nextMonth: "Nächster Monat",
  month: "Monat",
  year: "Jahr",
  today: "Heute",
  clear: "Löschen",
  atLeastCharacters: (count: number) => `Mindestens ${count} Zeichen`,
  showPassword: "Passwort anzeigen",
  hidePassword: "Passwort verbergen",
  invalidField: "Dieses Feld ist ungültig",
  thereIsAProblem: "Es gibt ein Problem",
  readFullText: "Vollständigen Text lesen",
  opensInNewTab: "(öffnet in neuem Tab)",
  accountKinds: {
    worker: { label: "Arbeitskraft", description: "Arbeit finden und sich auf Stellen bewerben." },
    company: { label: "Arbeitgeber", description: "Stellen veröffentlichen und einstellen." },
    recruitment_company: { label: "Personalvermittler", description: "Kandidaten für Arbeitgeber finden. Gelistet nach Prüfung durch unser Team." },
    staffing_company: { label: "Zeitarbeitsunternehmen", description: "Arbeitskräfte an Arbeitgeber überlassen. Gelistet nach Prüfung durch unser Team." },
  },
  kindIsFinal: `Diese Auswahl kann später nicht geändert werden. Um ${BRAND_NAME} als Arbeitskraft und als Arbeitgeber zu nutzen, registrieren Sie ein zweites Konto mit einer anderen E-Mail-Adresse.`,
  organizationTypes: { employer: "Arbeitgeber", recruitment_company: "Personalvermittler", staffing_company: "Zeitarbeitsunternehmen" },
  memberRoles: { owner: "Inhaber", admin: "Administrator", member: "Mitglied" },
} satisfies Translation<typeof en>;
