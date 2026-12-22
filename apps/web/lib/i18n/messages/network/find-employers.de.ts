import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers";

export default {
  title: "Arbeitgeber finden",
  intro:
    "Arbeitgeber mit einer öffentlichen Unternehmensseite und die offenen Personalaufträge, die Sie bedienen können, neueste Aktivität zuerst. Wenn ein Arbeitgeber nicht genannt werden möchte, wird sein Personalauftrag einzeln als „Unternehmen nicht genannt“ aufgeführt.",
  howOrdered: "Wie Ergebnisse sortiert werden",
  someFiltersIgnored: "Einige Filter wurden ignoriert",
  jobOrdersOf: (name: string) => `Personalaufträge von ${name}`,
  whyOnlyTitle: (title: string) => `Warum nur der Titel von ${title} angezeigt wird`,
  openJobOrder: "Personalauftrag öffnen",
  refusals: {
    not_listed:
      "Die Arbeitgebersuche ist für Unternehmen, die in den Partnerverzeichnissen gelistet sind. Ihr Unternehmen ist noch nicht gelistet.",
    profile_hidden: "Unser Team hat Ihr Unternehmensprofil ausgeblendet, daher ist die Arbeitgebersuche für Ihr Unternehmen nicht verfügbar.",
    organization_suspended: "Ihr Unternehmen ist gesperrt, daher steht ihm die Arbeitgebersuche nicht zur Verfügung.",
    plan_required: "Die Arbeitgebersuche ist Teil der kostenpflichtigen Partnertarife. Wählen Sie einen Tarif, um Arbeitgeber und ihre Personalaufträge zu suchen.",
  },
  choosePlan: "Tarif wählen",
  seeReview: "Prüfung Ihres Unternehmens ansehen",
  seeDecision: "Entscheidung ansehen",
  askOwner: "Bitten Sie einen Inhaber oder Administrator Ihres Unternehmens, einen Tarif zu wählen.",
  tooManySearches: "Zu viele Suchen. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
  advancedRequired: "Filter für Beruf und Größe sind in Professional verfügbar.",
  searchWithoutThem: "Ohne diese Filter suchen",
  noMatchTitle: "Keine Arbeitgeber oder Personalaufträge entsprechen Ihren Filtern",
  noneTitle: "Noch keine Arbeitgeber oder Personalaufträge passen zu Ihrem Profil",
  noMatchDescription: "Versuchen Sie weniger Filter oder ein anderes Zielland.",
  noneDescription: "Arbeitgeber erscheinen hier, wenn sie eine Unternehmensseite oder einen Personalauftrag für die Länder veröffentlichen, in denen Sie tätig sind.",
  clearFilters: "Filter zurücksetzen",
  editWhereYouServe: "„Wo Sie tätig sind“ bearbeiten",
  results: "Arbeitgeber und Personalaufträge",
  showMore: "Weitere Ergebnisse anzeigen",
  backToFirstPage: "Zurück zur ersten Seite",
  savedSearches: "Gespeicherte Suchen",
  noSavedSearches: "Noch keine gespeicherten Suchen. Wählen Sie Filter und klicken Sie auf „Suche speichern“.",
  resultsShown: (count: number) =>
    plural("de", count, { one: `${formatCount(count, "de")} Ergebnis angezeigt`, other: `${formatCount(count, "de")} Ergebnisse angezeigt` }),
  resultsShownMore: (count: number) =>
    plural("de", count, {
      one: `${formatCount(count, "de")} Ergebnis angezeigt, weitere auf der nächsten Seite`,
      other: `${formatCount(count, "de")} Ergebnisse angezeigt, weitere auf der nächsten Seite`,
    }),
  vacancies: (count: number) =>
    plural("de", count, { one: `${formatCount(count, "de")} öffentliche Stelle`, other: `${formatCount(count, "de")} öffentliche Stellen` }),
  jobOrders: (count: number) =>
    plural("de", count, {
      one: `${formatCount(count, "de")} offener Personalauftrag für Sie`,
      other: `${formatCount(count, "de")} offene Personalaufträge für Sie`,
    }),
  jobOrdersNewest: (count: number, shown: number) =>
    plural("de", count, {
      one: `${formatCount(count, "de")} offener Personalauftrag für Sie, die ${formatCount(shown, "de")} neuesten angezeigt`,
      other: `${formatCount(count, "de")} offene Personalaufträge für Sie, die ${formatCount(shown, "de")} neuesten angezeigt`,
    }),
  atLeastWorkers: (count: number) =>
    plural("de", count, { one: `mindestens ${formatCount(count, "de")} Arbeitskraft`, other: `mindestens ${formatCount(count, "de")} Arbeitskräfte` }),
  actions: {
    releaseOff: "Die Arbeitgebersuche ist derzeit nicht verfügbar.",
    chooseFilter: "Wählen Sie mindestens einen Filter, um eine Suche zu speichern.",
    notInPlan: "Gespeicherte Suchen sind in Professional und Enterprise verfügbar.",
    invalid: "Wählen Sie die Filter aus den Listen, um eine Suche zu speichern.",
    alreadyDeleted: "Diese gespeicherte Suche wurde bereits gelöscht.",
  },
} satisfies Translation<typeof en>;
