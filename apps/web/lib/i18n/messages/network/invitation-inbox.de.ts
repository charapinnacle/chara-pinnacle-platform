import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import type { en } from "./invitation-inbox";

export default {
  title: "Einladungen",
  description:
    "Personalbedarfe, zu denen Arbeitgeber Ihr Unternehmen eingeladen haben, die neuesten zuerst. Öffnen Sie einen, um ihn zu lesen und anzunehmen oder abzulehnen.",
  filterByStatus: "Nach Status filtern",
  all: "Alle",
  noneWithStatus: (status: string) => `Keine Einladungen mit dem Status ${status}`,
  showAll: "Alle Einladungen anzeigen",
  noneYet: "Noch keine Einladungen",
  noneYetDescription:
    "Arbeitgeber laden gelistete Personalvermittler und Zeitarbeitsunternehmen zu ihren Personalbedarfen ein. Ihre Inhaber und Administratoren werden per E-Mail benachrichtigt, wenn eine Einladung eingeht.",
  pageGone: "Diese Seite gibt es nicht mehr, daher werden die neuesten Einladungen angezeigt.",
  shown: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Einladung", other: "Einladungen" })} angezeigt`,
  shownMore: (count: number) =>
    `${formatCount(count, "de")} ${plural("de", count, { one: "Einladung", other: "Einladungen" })} angezeigt, weitere auf der nächsten Seite`,
  starts: (date: string) => `Beginn: <time>${date}</time>`,
  invited: (date: string) => `Eingeladen am <time>${date}</time>`,
  showMore: "Weitere Einladungen anzeigen",
  firstPage: "Zurück zur ersten Seite",
  metaTitle: "Einladung",
  invitedYourCompany: (employer: string, date: string) => `<employer>${employer}</employer> hat Ihr Unternehmen am <time>${date}</time> eingeladen.`,
  status: "Status",
  answered: (date: string) => `Beantwortet am <time>${date}</time>`,
  nextSteps: {
    invited: "Lesen Sie den Bedarf und nehmen Sie die Einladung dann an oder lehnen Sie sie ab. Der Arbeitgeber sieht Ihre Antwort.",
    viewed: "Lesen Sie den Bedarf und nehmen Sie die Einladung dann an oder lehnen Sie sie ab. Der Arbeitgeber sieht Ihre Antwort.",
    accepted: "Sie haben diese Einladung angenommen, und der Arbeitgeber sieht das. Senden Sie Ihr Angebot mit Ihrem Vorschlag.",
    declined: "Sie haben diese Einladung abgelehnt. Der Arbeitgeber sieht Ihre Antwort und Ihren Grund.",
    responded: "Sie haben zu dieser Einladung ein Angebot abgegeben. Öffnen Sie Ihr Angebot, um es zu lesen, zu ändern oder zurückzuziehen.",
    withdrawn: "Der Arbeitgeber hat diese Einladung zurückgezogen, daher kann sie nicht mehr beantwortet werden.",
    expired: "Der Bedarf wurde geschlossen, bevor die Einladung beantwortet wurde, daher ist sie abgelaufen.",
  },
  yourReason: (reason: string) => `Ihr Grund: ${reason}`,
  requirementNotOpen: (status: string) => `Status des Bedarfs: ${status}. Partner können derzeit kein Angebot dazu abgeben.`,
  requirementStatusInSentence: requirementLabels("de").status,
  changesTitle: "Änderungen seit Ihrer Einladung",
  changesIntro: "Die gespeicherten Änderungen des Arbeitgebers an diesem Bedarf seit der Einladung Ihres Unternehmens, mit den Werten vorher und nachher.",
  changesEmpty: "Der Arbeitgeber hat den Bedarf seit der Einladung Ihres Unternehmens nicht geändert.",
  theRequirement: "Der Bedarf",
  closedNotice: "Diese Einladung ist geschlossen, daher werden nur ihr Titel und der Arbeitgeber angezeigt.",
  backToInvitations: "Zurück zu den Einladungen",
  respondMetaTitle: "Angebot zu einer Einladung abgeben",
  respondTitle: "Angebot zu dieser Einladung abgeben",
  respondCrumb: "Angebot abgeben",
} satisfies Translation<typeof en>;
