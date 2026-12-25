import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-details";

export default {
  view: {
    numberOfWorkers: "Anzahl der Arbeitskräfte",
    location: "Ort",
    furtherDestinations: "Weitere Zielländer",
    industry: "Branche",
    startDate: "Startdatum",
    projectDuration: "Projektdauer",
    permanent: "Unbefristet oder offen",
    employmentType: "Beschäftigungsart",
    experience: "Erfahrung",
    notStated: "Nicht angegeben",
    salary: "Gehalt oder Budget",
    accommodation: "Unterkunft",
    workPermit: "Unterstützung bei der Arbeitserlaubnis",
    visa: "Visa-Unterstützung",
    recruitment: "Rekrutierung",
    partners: "Personalpartner",
    whoCanSeeIt: "Wer ihn sehen kann",
    marketplaceWithName: "Marktplatz für Personalaufträge, mit Ihrem Firmennamen",
    marketplaceWithoutName: "Marktplatz für Personalaufträge, ohne Ihren Firmennamen",
    publishedOn: "Veröffentlicht am",
    occupations: "Berufe",
    skills: "Fähigkeiten",
    yes: "Ja",
    no: "Nein",
  },
  history: {
    loadFailed: "Die Änderungen konnten nicht geladen werden. Laden Sie die Seite neu, um es erneut zu versuchen.",
    changedOn: (date: string) => `Geändert am <time>${date}</time>`,
    changedOnBy: (date: string, who: string) => `Geändert am <time>${date}</time> · ${who}`,
    before: "Vorher: ",
    after: "Nachher: ",
    none: "Keine",
    formerMember: "Ein ehemaliges Mitglied",
    companyMember: "Ein Mitglied Ihres Unternehmens",
  },
  notice: {
    closesOn: (date: string) => `Endet am <time>${date}</time>`,
    extendHint: "Verlängern Sie ihn, wenn Sie noch Arbeitskräfte brauchen; Partner können bis dahin Angebote abgeben.",
    pausedNote:
      "Ein von Ihnen pausierter Bedarf endet ebenfalls an diesem Datum, sofern Sie ihn nicht verlängern. Ein Bedarf, der wegen eines abgelaufenen Abonnements pausiert wurde, bleibt pausiert, bis Sie ihn wieder öffnen.",
  },
  partners: {
    heading: "Partner für diesen Bedarf",
    draft: (countries: string) =>
      `Sehen Sie sich vorab die gelisteten Partner für diese Berufe an. Zielländer: ${countries}. Veröffentlichen Sie den Bedarf, um mit ihnen zu arbeiten.`,
    published: (countries: string) =>
      `Sehen Sie die gelisteten Partner für diese Berufe und warum jeder von ihnen vorgeschlagen wird. Zielländer: ${countries}.`,
    button: "Partner für diesen Bedarf finden",
  },
  workers: {
    heading: "Arbeitskräfte für diesen Bedarf",
    body: "Durchsuchen Sie die Arbeitskräfte, die gefunden werden möchten, beginnend mit dem Beruf und dem Zielort dieses Bedarfs, und speichern Sie die passenden Karten.",
    button: "Arbeitskräfte für diesen Bedarf finden",
  },
  match: {
    body: "Sehen Sie die Arbeitskräfte, Vermittlungspartner und Zeitarbeitspartner, deren Profile zu diesem Bedarf passen, und warum jeder davon passt.",
    button: "Treffer finden",
  },
  vacancies: {
    heading: "Stellen für Direktbewerbungen",
    loadFailed: "Die verknüpften Stellen konnten nicht geladen werden. Laden Sie die Seite neu, um es erneut zu versuchen.",
    introCreate:
      "Bewerber bewerben sich nicht auf einen Personalbedarf. Erstellen Sie pro Beruf einen Stellenentwurf, prüfen Sie ihn und veröffentlichen Sie ihn, um Bewerbungen zu erhalten.",
    introCreated: "Bewerber bewerben sich nicht auf einen Personalbedarf. Diese Stellen wurden daraus erstellt.",
    anonymous:
      "Partner sehen diesen Bedarf als Personalauftrag ohne Ihren Firmennamen. Eine veröffentlichte Stelle zeigt Ihren Firmennamen. Bearbeiten Sie daher jede Stelle vor der Veröffentlichung und lassen Sie alles weg, was Partner dem Personalauftrag zuordnen könnten. Die Stellen werden ohne Stadt und Gehalt erstellt: Wenn Sie dieselbe Stadt und dasselbe Gehalt wie im Personalauftrag eintragen, können Partner die Stelle damit verknüpfen.",
    list: "Verknüpfte Stellen",
    created: (date: string) => `Erstellt am ${date}`,
    none: "Aus diesem Bedarf wurden noch keine Stellen erstellt.",
  },
} satisfies Translation<typeof en>;
