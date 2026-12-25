import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notifications";

export default {
  title: "Benachrichtigungen",
  description: "Neuigkeiten zu Ihrem Konto und Ihrer Arbeit auf der Plattform, die neuesten zuerst.",
  settingsLink: "Benachrichtigungseinstellungen",
  undeliverableTitle: "Wir konnten keine E-Mail an Ihre Adresse zustellen",
  undeliverableBody: "Prüfen Sie, ob Ihre E-Mail-Adresse korrekt ist. Bis sie sich ändert, werden Benachrichtigungen nur hier angezeigt.",
  loadError: "Ihre Benachrichtigungen konnten nicht geladen werden",
  notMarked: "Die Benachrichtigungen wurden nicht als gelesen markiert",
  markedRead: "Als gelesen markiert",
  allMarkedRead: "Alle Benachrichtigungen als gelesen markiert",
  noMoreOnPage: "Keine weiteren Benachrichtigungen auf dieser Seite",
  backToFirst: "Zurück zur ersten Seite",
  empty: "Noch keine Benachrichtigungen",
  emptyDescription: "Hier erscheinen Neuigkeiten zu Ihrem Konto und Ihrer Arbeit auf der Plattform.",
  unreadOnPage: (count: number) => `${formatCount(count, "de")} ungelesen auf dieser Seite`,
  allRead: "Alles auf dieser Seite ist gelesen",
  markAllRead: "Alle als gelesen markieren",
  older: "Ältere Benachrichtigungen",
  unread: "Ungelesen: ",
  markRead: "Als gelesen markieren",
} satisfies Translation<typeof en>;
