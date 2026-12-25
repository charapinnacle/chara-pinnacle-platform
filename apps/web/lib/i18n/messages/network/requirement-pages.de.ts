import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-pages";

export default {
  requirements: "Personalbedarfe",
  requirement: "Personalbedarf",
  postRequirement: "Personalbedarf erfassen",
  editRequirement: "Personalbedarf bearbeiten",
  listDescription: (name: string) =>
    `${name}. Beschreiben Sie einmal einen Bedarf an einer Gruppe von Arbeitskräften; Bewerber bewerben sich nicht darauf.`,
  emptyTitle: "Noch keine Personalbedarfe",
  emptyCreate:
    "Erfassen Sie einen Bedarf an einer Gruppe von Arbeitskräften. Er wird als Entwurf gespeichert und ist für Partner nicht sichtbar.",
  emptyMember: "Die Personalbedarfe Ihres Unternehmens erfasst ein Inhaber oder Administrator.",
  created: (date: string) => `Erstellt am ${date}`,
  editTitle: (title: string) => `Bearbeiten<sr>: ${title}</sr>`,
  showMore: "Weitere Personalbedarfe anzeigen",
  backToNewest: "Zurück zu den neuesten Personalbedarfen",
  newDescription: (name: string) => `${name}. Der Bedarf wird als Entwurf gespeichert und ist für Partner nicht sichtbar.`,
  moderationEffect:
    "Er ist nicht auf dem Marktplatz für Personalaufträge, und Partner können weder Angebote abgeben noch Kandidaten dafür vorschlagen",
  changeHistory: "Änderungsverlauf",
  historyIntro:
    "Jede gespeicherte Änderung seit der Veröffentlichung, mit den Werten vorher und nachher. Die von Ihnen eingeladenen Partner erfahren, was sich geändert hat.",
  historyEmpty: "Keine Änderungen seit der Veröffentlichung.",
  editDescription: (title: string) => `${title}. Beim Speichern bleibt der Status erhalten.`,
  editDescriptionNotify: (title: string) =>
    `${title}. Beim Speichern bleibt der Status erhalten, und die von Ihnen eingeladenen Partner erfahren, welche Felder sich geändert haben.`,
  editCrumb: "Bearbeiten",
  hiddenNotice: "Dieser Personalbedarf wurde von der Moderation ausgeblendet und kann nicht geändert werden.",
  seeReasons: "Gründe und Widerspruchsmöglichkeit ansehen",
  cancelBack: "Abbrechen und zum Personalbedarf zurückkehren",
  goBack: "Zurück zum Personalbedarf",
  findPartners: "Partner für diesen Bedarf finden",
  findPartnersCrumb: "Partner finden",
  partnersLead: (countries: string) =>
    `Gelistete Partner, die mindestens ein Zielland bedienen und mindestens einen Beruf dieses Bedarfs anbieten. Zielländer: ${countries}. Sie sind nach der Zahl der erfüllten Kriterien sortiert, dann danach, wie kürzlich sie ihr Profil aktualisiert haben.`,
  notTold: "Partner erfahren nicht, dass sie vorgeschlagen wurden.",
  howOrdered: "Wie Vorschläge sortiert werden",
  notSuggested: "Partner werden für Bedarfe vorgeschlagen, die Partner brauchen und nicht geschlossen oder besetzt sind.",
  backToRequirement: "Zurück zum Bedarf",
  tooManySearches: "Zu viele Suchen. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
  draftPreview: "Dieser Bedarf ist ein Entwurf. Diese Vorschläge sind eine Vorschau; veröffentlichen Sie den Bedarf, um mit Partnern zu arbeiten.",
} satisfies Translation<typeof en>;
