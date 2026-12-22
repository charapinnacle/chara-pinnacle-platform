import { plural, type Translation } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import type { en } from "./companies";

export default {
  find: {
    title: "Unternehmen finden",
    lead: "Personalvermittler und Zeitarbeitsunternehmen mit einem kostenpflichtigen Partnertarif finden Arbeitgeber, die Arbeitskräfte brauchen: Arbeitgeber mit einer öffentlichen Unternehmensseite und offenen Personalaufträgen, nach Zielland, Branche, Beruf und Anzahl der Arbeitskräfte.",
    findEmployers: "Arbeitgeber finden",
    findEmployersFor: (name: string) => `Arbeitgeber finden für <name>${name}</name>`,
    partnersOnly: "Die Arbeitgebersuche ist für Personalvermittler und Zeitarbeitsunternehmen, die in den Partnerverzeichnissen gelistet sind.",
    signInOrRegister: "Melden Sie sich mit Ihrem Personalvermittler oder Zeitarbeitsunternehmen an, um Arbeitgeber zu finden, oder registrieren Sie Ihr Unternehmen.",
    signUpAsPartner: "Als Personalvermittler oder Zeitarbeitsunternehmen registrieren",
    whatTheSearchShows: "Was die Suche zeigt",
    searchShows:
      "Arbeitgeber, die eine Unternehmensseite veröffentlichen, mit ihren öffentlichen Stellen, und die offenen Personalaufträge, die zu den Ländern passen, die ein Unternehmen bedient, und zu den Berufen, die es angibt. Filter nach Zielland und Branche gibt es in jedem kostenpflichtigen Partnertarif; Beruf, Anzahl der Arbeitskräfte und gespeicherte Suchen in Professional und Enterprise.",
    ordering: "Die Ergebnisse sind nach der letzten Aktivität jedes Arbeitgebers sortiert, die neueste zuerst. Kein Arbeitgeber zahlt für eine höhere Position.",
    notNamedHeading: "Arbeitgeber ohne Namen",
    notNamed: (label: string) =>
      `Ein Arbeitgeber kann einen Personalauftrag ohne seinen Namen veröffentlichen. Der Personalauftrag wird dann für sich als „${label}“ angezeigt, mit Branche und Zielland, und nie neben der Unternehmensseite des Arbeitgebers.`,
    contactOnlyByResponse: "Unternehmen kontaktieren Arbeitgeber nur über ein Angebot auf einen Personalauftrag, nie per E-Mail oder Telefon aus der Suche.",
  },
  page: {
    editPage: "Seite bearbeiten",
    reportCompany: "Unternehmen melden",
    notAvailableTitle: "Seite nicht verfügbar",
    notAvailable: "Diese Unternehmensseite ist nicht verfügbar",
    basedInLabel: "Sitz",
    basedIn: (country: string) => `Sitz: ${country}`,
    industry: "Branche",
    website: "Website",
    aboutTheCompany: "Über das Unternehmen",
    openVacancies: "Offene Stellen",
    noOpenVacancies: "Derzeit keine offenen Stellen",
    checkBackSoon: "Schauen Sie bald wieder vorbei.",
    newestVacancies: (shown: number, total: number) => `Die neuesten offenen Stellen: ${formatCount(shown, "de")} von ${formatCount(total, "de")}.`,
    place: (city: string, country: string) => `${city}, ${country}`,
    posted: (date: string) => `Veröffentlicht am <date>${date}</date>`,
    jobOrders: "Personalaufträge",
    jobOrdersForPartner:
      "Bedarf an Arbeitskräften, den dieses Unternehmen für Personalvermittler und Zeitarbeitsunternehmen veröffentlicht hat. Öffnen Sie einen Auftrag, um zu sehen, ob Ihr Unternehmen ein Angebot abgeben kann.",
    jobOrdersForVisitor:
      "Bedarf an Arbeitskräften, den dieses Unternehmen für Personalvermittler und Zeitarbeitsunternehmen veröffentlicht hat; diese sehen die Details nach der Anmeldung.",
    newestJobOrders: (shown: number, total: number) => `Die neuesten Personalaufträge: ${formatCount(shown, "de")} von ${formatCount(total, "de")}.`,
    jobOrderLine: (count: number, date: string) =>
      `<count>${formatCount(count, "de")}</count> ${plural("de", count, { one: "Arbeitskraft", other: "Arbeitskräfte" })} · Veröffentlicht am <date>${date}</date>`,
  },
} satisfies Translation<typeof en>;
