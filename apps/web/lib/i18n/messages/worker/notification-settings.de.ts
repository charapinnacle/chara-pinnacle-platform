import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notification-settings";

export default {
  title: "Benachrichtigungseinstellungen",
  description: "Jede Benachrichtigung wird in der App angezeigt. Wählen Sie, welche Sie zusätzlich per E-Mail erhalten.",
  newApplications: {
    title: "Neue Bewerbungen",
    description: "Wählen Sie, wie Sie von Bewerbungen auf Ihre Stellen erfahren. Dies gilt nur für Sie.",
    onlyWhileOn: "Diese Auswahl gilt nur, solange die E-Mails „Neue Bewerbungen“ unter E-Mail-Benachrichtigungen eingeschaltet sind.",
  },
  applicationUpdates: {
    title: "Neuigkeiten zu Bewerbungen",
    description: "Wir senden Ihnen eine E-Mail, sobald sich die Phase einer Bewerbung ändert, außer wenn ein Arbeitgeber sie öffnet.",
    alwaysSent: "E-Mails zum Bewerbungsstatus werden immer gesendet. Sie können nicht abgeschaltet werden.",
  },
  emailNotifications: {
    title: "E-Mail-Benachrichtigungen",
    description: "Jede Benachrichtigung wird in der App angezeigt. Wählen Sie, welche Ihnen zusätzlich per E-Mail gesendet werden.",
  },
  alwaysSent: "Immer gesendet",
  alwaysSentDescription: "Diese E-Mails betreffen Ihr Konto oder Ihre Pflichten und können nicht abgeschaltet werden.",
  delivery: {
    legend: "E-Mails zu neuen Bewerbungen",
    immediate: { label: "Sofort", description: "Eine E-Mail für jede neue Bewerbung, sobald sie eingeht." },
    daily_summary: { label: "Tägliche Zusammenfassung", description: "Eine E-Mail pro Tag um 08:00 Uhr mitteleuropäischer Zeit, nur wenn es neue Bewerbungen gibt." },
  },
  save: "Speichern",
  notSaved: "Die Einstellungen wurden nicht gespeichert",
  saved: "Benachrichtigungseinstellungen gespeichert",
  errors: {
    chooseDelivery: "Wählen Sie, wie Sie E-Mails zu neuen Bewerbungen erhalten möchten.",
    chooseKind: "Wählen Sie mindestens eine Art aus.",
    onlyEmployers: "Nur Arbeitgeberkonten können wählen, wie E-Mails zu neuen Bewerbungen gesendet werden.",
    mandatoryKind: "E-Mails, die immer gesendet werden, können nicht abgeschaltet werden.",
  },
} satisfies Translation<typeof en>;
