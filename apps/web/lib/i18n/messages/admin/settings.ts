import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/settings.lt";
import ar from "#translations/admin/settings.ar";
import pl from "#translations/admin/settings.pl";
import cs from "#translations/admin/settings.cs";
import de from "#translations/admin/settings.de";

// The platform settings and release switches of the console (FR-R2 AC7): the page, the lists, the change dialog, the rule
// of each setting in words, its field errors and the refusals of the save. The names of the settings are in
// setting-labels.ts.
export const en = {
  intro: "Each setting has a type and a range. Changes apply at once and are recorded with the old and new value and your reason.",
  empty: "No settings can be changed here",
  releases: "Releases",
  releasesDescription:
    "Switching a release on puts its pages live for everyone at once. It can be switched on only once every legal document of the release is approved; switching it off is always possible.",
  releaseSwitches: "Release switches",
  settings: "Settings",
  platformSettings: "Platform settings",
  releaseColumns: { release: "Release", state: "State", documents: "Legal documents", actions: "Actions" },
  settingColumns: { setting: "Setting", value: "Value", rule: "Rule", actions: "Actions" },
  live: "Live",
  on: "On",
  off: "Off",
  notSet: "Not set",
  noneNeeded: "None needed",
  notApproved: (count: number, documents: string) => `${count} not approved: ${documents}`,
  allApproved: "All approved",
  draft: (slug: string) => `${slug}: still a draft`,
  notPublished: (slug: string) => `${slug}: not published`,
  rules: {
    wholeNumber: (min: number, max: number) => `A whole number from ${min} to ${max}.`,
    onOff: "On or off.",
    email: "An email address.",
    text: (min: number, max: number) => `Text of ${min} to ${max} characters.`,
  },
  errors: {
    wholeNumber: (min: number, max: number) => `Enter a whole number from ${min} to ${max}`,
    onOff: "Choose on or off.",
    email: "Enter an email address.",
    text: (min: number, max: number) => `Enter ${min} to ${max} characters`,
    outsideRule: "This value is outside the rule of the setting",
    notEditable: "This setting cannot be changed here.",
    releaseBlocked: (documents: string) => `The release cannot go live until these legal documents are approved: ${documents}.`,
  },
  change: (label: string) => `Change<sr> ${label}</sr>`,
  failure: "The setting was not saved",
  nothingChanged: "Nothing was changed. Enter a new value.",
  saved: (label: string) => `${label} is saved`,
  now: (value: string) => `Now ${value}`,
  changeLine: (label: string, from: string, to: string) => `${label}: ${from} → ${to}`,
  blockedHeading: "The release cannot go live until these legal documents are approved:",
  goLiveWarning:
    "Switching this on puts the release live for every visitor and user at once. Run the go-live check before you switch it on.",
  back: "Back",
  switchOn: "Switch the release on",
  save: "Save setting",
  settingKey: (key: string) => `Setting <code>${key}</code>`,
  value: "Value",
  chooseOnOff: "Choose on or off",
  reviewChange: "Review change",
};

export const settingMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./settings.lt"),
  ar: () => import("./settings.ar"),
  pl: () => import("./settings.pl"),
  cs: () => import("./settings.cs"),
  de: () => import("./settings.de"),
});
