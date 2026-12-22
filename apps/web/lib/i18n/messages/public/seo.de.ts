import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./seo";

const B = BRAND_NAME;

export default {
  legalIndexDescription: `Die aktuelle Fassung aller rechtlichen Dokumente von ${B} – Bedingungen, Datenschutzerklärung und Regeln – mit Veröffentlichungsdatum, auf Englisch.`,
  legalPageDescription: (title: string, version: number, date: string) =>
    `${title} (${B}): Version ${version}, veröffentlicht am ${date}. Das Dokument ist nur auf Englisch verfügbar.`,
  recruitmentDirectory: {
    title: "Vermittlungspartner finden",
    description: `Suchen Sie Personalvermittler auf ${B} nach Zielland, Beruf, Herkunftsland, Branche, Sprache und Art der Vermittlung.`,
  },
  staffingDirectory: {
    title: "Zeitarbeitspartner finden",
    description: `Suchen Sie Zeitarbeitsunternehmen auf ${B} nach bedientem Markt, Beruf, Tätigkeitsland, Branche, Art der Überlassung und Größe der Belegschaft.`,
  },
  forPartners: {
    title: "Für Personalvermittler und Zeitarbeitsunternehmen",
    description: `Wie sich Personalvermittler und Zeitarbeitsunternehmen auf ${B} eintragen, wo Arbeitgeber nach Partnern suchen.`,
  },
  jobOrdersDescription: `Wie Arbeitgeber auf ${B} ihren Personalbedarf als Personalaufträge für Vermittler und Zeitarbeitsunternehmen veröffentlichen und wer sie sieht.`,
  findCompaniesDescription: `Wie Personalvermittler und Zeitarbeitsunternehmen auf ${B} Arbeitgeber mit öffentlicher Unternehmensseite und offenen Personalaufträgen finden.`,
  findWorkersDescription: `Wie Arbeitgeber, Vermittler und Zeitarbeitsunternehmen auf ${B} Arbeitskräfte finden, die gefunden werden möchten, ohne Namen oder Kontaktdaten.`,
  requestWorkersDescription: `Wie Arbeitgeber auf ${B} Zeitarbeitspartner um Arbeitskräfte bitten: Beruf, Anzahl, Ort und Beginn in einer Anfrage.`,
  rankingDescription: `Die Parameter, die über die Reihenfolge der Vermittlungs- und Zeitarbeitspartner in den Suchen von ${B} entscheiden, und was sie nie beeinflusst.`,
  corridorsDescription: `Woher Vermittlungs- und Zeitarbeitspartner auf ${B} Arbeitskräfte gewinnen und welche Länder sie bedienen, mit verfügbaren Kräften als Spannen.`,
  corridor: {
    title: (source: string, destination: string) => `Arbeitskräftekorridor: ${source} – ${destination}`,
    description: (source: string, destination: string) =>
      `Vermittlungs- und Zeitarbeitspartner auf ${B} in diesem Korridor. Herkunftsland: ${source}. Zielland: ${destination}.`,
  },
  jobSearchDescription: (heading: string) => `${heading}: offene Stellen von Arbeitgebern auf ${B}, die neuesten zuerst, mit Arbeitgeber, Ort und Gehalt.`,
  network: {
    title: (destination: string) => `Arbeitskräftenetzwerk: ${destination}`,
    description: (destination: string) => `Vermittlungs- und Zeitarbeitspartner auf ${B} nach Branche, Beruf und Land. Zielland: ${destination}.`,
  },
  listSeparator: ", ",
  partner: {
    kinds: {
      recruitment_company: "Personalvermittler",
      staffing_company: "Zeitarbeitsunternehmen",
    },
    title: (name: string, kind: string, country: string) => `${name} - ${kind}, ${country}`,
    summary: (name: string, kind: string, basedIn: string) => `${name}, ${kind}. Sitz: ${basedIn}.`,
    summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
      `${name}, ${kind}. Sitz: ${basedIn}. Herkunftsländer der Arbeitskräfte: ${sources}.`,
    summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name}, ${kind}. Sitz: ${basedIn}. Zielländer: ${served}.`,
    summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
      `${name}, ${kind}. Sitz: ${basedIn}. Herkunftsländer der Arbeitskräfte: ${sources}. Zielländer: ${served}.`,
  },
  company: {
    title: (name: string, country: string) => `${name} - Unternehmen, ${country}`,
    titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry}, ${country}`,
    description: (name: string, country: string) => `Offene Stellen bei ${name}. Land: ${country}.`,
    descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
      `Offene Stellen bei ${name}. Branche: ${industry}. Land: ${country}.`,
  },
} satisfies Translation<typeof en>;
