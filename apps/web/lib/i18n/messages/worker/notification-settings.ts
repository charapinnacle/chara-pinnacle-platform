import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/notification-settings.lt";
import ar from "#translations/worker/notification-settings.ar";
import pl from "#translations/worker/notification-settings.pl";
import cs from "#translations/worker/notification-settings.cs";
import de from "#translations/worker/notification-settings.de";

// The notification settings page, its form for new-application emails, and the refusals of the form and its actions. English
// daily_summary must keep DAILY_SUMMARY_TIME_TEXT of lib/validation/notifications.ts, which the e2e spec reads.
export const en = {
  title: "Notification settings",
  description: "Every notification is shown in the app. Choose which ones also reach you by email.",
  newApplications: {
    title: "New applications",
    description: "Choose how you hear about applications to your vacancies. This applies to you only.",
    onlyWhileOn: "This choice applies only while the “New applications” emails are switched on under Email notifications.",
  },
  applicationUpdates: {
    title: "Application updates",
    description: "We email you whenever the stage of an application changes, except when an employer opens it.",
    alwaysSent: "Application status emails are always sent. They cannot be switched off.",
  },
  emailNotifications: {
    title: "Email notifications",
    description: "Every notification is shown in the app. Choose which ones are also sent to you by email.",
  },
  alwaysSent: "Always sent",
  alwaysSentDescription: "These emails concern your account or your obligations and cannot be switched off.",
  delivery: {
    legend: "Emails about new applications",
    immediate: { label: "Immediately", description: "One email for each new application, as it arrives." },
    daily_summary: { label: "Daily summary", description: "One email a day at 08:00 Central European time, only when there are new applications." },
  },
  save: "Save",
  notSaved: "The settings were not saved",
  saved: "Notification settings saved",
  errors: {
    chooseDelivery: "Choose how to receive new-application emails.",
    chooseKind: "Choose at least one kind.",
    onlyEmployers: "Only employer accounts can choose how new-application emails are sent.",
    mandatoryKind: "Emails that are always sent cannot be switched off.",
  },
};

export const notificationSettingsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./notification-settings.lt"),
  ar: () => import("./notification-settings.ar"),
  pl: () => import("./notification-settings.pl"),
  cs: () => import("./notification-settings.cs"),
  de: () => import("./notification-settings.de"),
});
