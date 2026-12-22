import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-pages";

export default {
  vacancies: "Stellen",
  vacancy: "Stelle",
  newVacancy: "Neue Stelle",
  editVacancy: "Stelle bearbeiten",
  preview: "Vorschau",
  edit: "Bearbeiten",
  createVacancy: "Stelle anlegen",
  noStatus: {
    draft: "Keine Stellenentwürfe",
    open: "Keine offenen Stellen",
    paused: "Keine pausierten Stellen",
    closed: "Keine geschlossenen Stellen",
    filled: "Keine besetzten Stellen",
  },
  showAll: "Alle Stellen anzeigen",
  noneYet: "Noch keine Stellen",
  noneYetManager: "Legen Sie die erste Stelle als Entwurf an und sehen Sie sich die Vorschau an, bevor sie öffentlich wird.",
  noneYetMember: "Die Stellen Ihres Unternehmens legt ein Inhaber oder Administrator an.",
  howToAppeal: "So legen Sie Widerspruch ein",
  showMore: "Weitere Stellen anzeigen",
  backToNewest: "Zurück zu den neuesten Stellen",
  hidden: "Unsere Moderatoren haben diese Stelle ausgeblendet, daher ist sie nicht öffentlich. Der Inhaber und die Administratoren haben die Gründe per E-Mail erhalten.",
  appealRoute: "Um Widerspruch einzulegen, folgen Sie dem Weg auf der Seite <link>Beschwerde- und Streitbeilegungsverfahren</link>.",
  seeDecision: "Entscheidung ansehen und Widerspruch einlegen",
  editTheVacancy: "Die Stelle bearbeiten",
  applicants: "Bewerber",
  previewAsCandidates: "Vorschau aus Sicht der Bewerber",
  editDescription: (title: string, status: string) => `${title}. Status: ${status}. Beim Speichern bleibt der Status erhalten.`,
  editDescriptionPublic: (title: string, status: string) =>
    `${title}. Status: ${status}. Beim Speichern bleibt der Status erhalten, und die öffentliche Seite zeigt die Änderungen sofort.`,
  filledFinal: "Diese Stelle ist besetzt. Eine besetzte Stelle ist endgültig und kann nicht mehr geändert werden.",
  hiddenEdit:
    "Unsere Moderatoren haben diese Stelle ausgeblendet. Das Speichern Ihrer Änderungen macht sie nicht wieder öffentlich; um Widerspruch einzulegen, folgen Sie dem Weg auf der Seite <link>Beschwerde- und Streitbeilegungsverfahren</link>.",
  hiddenEditDecision:
    "Unsere Moderatoren haben diese Stelle ausgeblendet. Das Speichern Ihrer Änderungen macht sie nicht wieder öffentlich; um Widerspruch einzulegen, <link>sehen Sie sich die Entscheidung an und legen Sie Widerspruch ein</link>.",
  cancelBack: "Abbrechen und zurück zur Stelle",
  goBack: "Zurück zur Stelle",
  previewNotPublic: "Vorschau - nicht öffentlich",
  newDescription: (name: string) => `${name}. Die Stelle wird als Entwurf gespeichert und ist nicht öffentlich.`,
} satisfies Translation<typeof en>;
