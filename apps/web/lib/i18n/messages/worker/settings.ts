import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/worker/settings.lt";
import ar from "#translations/worker/settings.ar";
import pl from "#translations/worker/settings.pl";
import cs from "#translations/worker/settings.cs";
import de from "#translations/worker/settings.de";

// The Settings page of every account: the account, sign-in and security, the email choices and the person's data.
export const en = {
  description: "Your account, how you sign in, the emails you get and your data.",
  name: "Name",
  notSetYet: "Not set yet",
  nameDescription: "Shown in your account menu and to your team.",
  emailAddress: "Email address",
  languageDescription: "The language of the pages in this browser.",
  none: "None",
  security: "Sign-in and security",
  password: "Password",
  passwordDescription: "We email you a link to set a new password.",
  changePassword: "Change password",
  twoStep: "Two-step verification",
  twoStepOn: (count: number, date: string) =>
    `On · ${plural("en", count, { one: `${count} device`, other: `${count} devices` })}, the first added ${date}`,
  twoStepOff: "Off. Owners, admins and staff need it; anyone can turn it on.",
  manage: "Manage",
  turnOn: "Turn on",
  notifications: "Notifications",
  emails: "Emails",
  emailsDescription: "Choose which notifications also reach you by email. Every notification is shown in the app.",
  manageEmails: "Manage emails",
  yourData: "Your data",
  downloadMyData: "Download my data",
  downloadDescription: "A copy of the personal data we hold about you.",
  requestCopy: "Request a copy",
  deleteAccount: "Delete account",
  deleteDescription: "Ask us to erase your profile and documents. You have time to change your mind.",
};

export const settingsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./settings.lt"),
  ar: () => import("./settings.ar"),
  pl: () => import("./settings.pl"),
  cs: () => import("./settings.cs"),
  de: () => import("./settings.de"),
});
