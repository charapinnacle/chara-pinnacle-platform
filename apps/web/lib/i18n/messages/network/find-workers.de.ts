import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers";

export default {
  title: "Arbeitskräfte finden",
  intro:
    "Arbeitskräfte, die von Unternehmen gefunden werden möchten. Karten zeigen, was eine Arbeitskraft macht, wo sie lebt und arbeiten möchte und wann sie verfügbar ist, aber nie ihren Namen, ihr Foto oder ihre Kontaktdaten.",
  howOrdered: "Wie Ergebnisse sortiert werden",
  searchingForRequirement: (title: string) => `Suche für den Bedarf <link>${title}</link>. Gespeicherte Karten werden bei ihm abgelegt.`,
  someFiltersIgnored: "Einige Filter wurden ignoriert",
  worker: "Arbeitskraft",
  findPartnersFrom: (country: string) => `Personalvermittler für Arbeitskräfte aus diesem Land finden: ${country}`,
  requestSentOn: (date: string) => `Anfrage gesendet am <time>${date}</time>`,
  viewFullProfile: "Vollständiges Profil ansehen",
  ofWorker: (label: string) => `: ${label}`,
  refusals: {
    not_listed:
      "Die Arbeitskräftesuche ist für Unternehmen, die in den Partnerverzeichnissen gelistet sind. Ihr Unternehmen ist noch nicht gelistet.",
    profile_hidden: "Unser Team hat Ihr Unternehmensprofil ausgeblendet, daher ist die Arbeitskräftesuche für Ihr Unternehmen nicht verfügbar.",
    organization_suspended: "Ihre Organisation ist gesperrt, daher ist die Arbeitskräftesuche für sie nicht verfügbar.",
    plan_required:
      "Die Arbeitskräftesuche ist Teil der kostenpflichtigen Tarife. Unternehmen mit einem kostenpflichtigen Tarif suchen Arbeitskräfte, die gefunden werden möchten, nach Beruf, Land, Sprachen, Erfahrung und Verfügbarkeit. Karten zeigen nie einen Namen, ein Foto oder Kontaktdaten.",
  },
  upgradePlan: "Tarif upgraden",
  seeReview: "Prüfung Ihres Unternehmens ansehen",
  seeDecision: "Entscheidung ansehen",
  askOwner: "Bitten Sie einen Inhaber oder Administrator Ihrer Organisation, einen Tarif zu wählen.",
  tooManySearches: "Zu viele Suchen. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
  advancedRequired:
    "Filter für Fähigkeiten, Sprachen, Erfahrung, Branche, Beschäftigungsart und Arbeitserlaubnis sind in Professional und Enterprise verfügbar.",
  searchWithoutThem: "Ohne diese Filter suchen",
  results: "Ergebnisse",
  noMatchTitle: "Keine Arbeitskräfte entsprechen Ihrer Suche",
  noMatchDescription: "Versuchen Sie weniger Filter oder einen anderen Beruf.",
  noneVisibleTitle: "Noch keine Arbeitskräfte sichtbar",
  noneVisibleDescription: "Arbeitskräfte erscheinen hier, sobald sie sich entscheiden, von Unternehmen gefunden zu werden.",
  clearFilters: "Filter zurücksetzen",
  workers: "Arbeitskräfte",
  showMore: "Weitere Arbeitskräfte anzeigen",
  backToFirstPage: "Zurück zur ersten Seite",
  noLongerVisible: "Diese Arbeitskraft ist nicht mehr sichtbar.",
  noLongerVisibleLabel: "nicht mehr sichtbare Arbeitskraft",
  savedForRequirement: "Für diesen Bedarf gespeichert",
  savedWorkers: "Gespeicherte Arbeitskräfte",
  noSaved: "Noch keine gespeicherten Arbeitskräfte. Klicken Sie auf einer Karte auf „Speichern“, um sie hier zu behalten.",
  matchedOn: (items: string) => `Übereinstimmung: ${items}`,
  withCountry: (label: string, country: string) => `${label} ${country}`,
  matchLabels: {
    occupation: "Beruf",
    headline: "Überschrift",
    skills: "Fähigkeiten",
    current_country: "Wohnsitzland",
    destination: "Zielland",
    availability: "Verfügbarkeit",
    experience: "Erfahrung",
    industry: "Branche",
    employment_type: "Beschäftigungsart",
    work_authorization: "Arbeitserlaubnis",
  },
  noWorkersFound: "Keine Arbeitskräfte gefunden.",
  workersShown: (count: number) =>
    plural("de", count, {
      one: `${formatCount(count, "de")} Arbeitskraft angezeigt. Weitere auf der nächsten Seite.`,
      other: `${formatCount(count, "de")} Arbeitskräfte angezeigt. Weitere auf der nächsten Seite.`,
    }),
  workersFound: (count: number) =>
    plural("de", count, { one: `${formatCount(count, "de")} Arbeitskraft gefunden.`, other: `${formatCount(count, "de")} Arbeitskräfte gefunden.` }),
  directContact: {
    partner_required: "Kontakt über einen lizenzierten Partner",
    blocked: "Direkter Kontakt ist nicht erlaubt",
  },
  actions: {
    releaseOff: "Die Arbeitskräftesuche ist derzeit nicht verfügbar.",
    notVisible: "Diese Arbeitskraft ist in der Arbeitskräftesuche nicht mehr sichtbar.",
    requirementClosed: "Für diesen Bedarf können keine Karten mehr gespeichert werden, da er geschlossen ist.",
    notInPlan: "Die Arbeitskräftesuche ist Teil der kostenpflichtigen Tarife.",
  },
} satisfies Translation<typeof en>;
