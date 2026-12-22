import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-find-workers.lt";
import ar from "#translations/worker/passport-find-workers.ar";
import pl from "#translations/worker/passport-find-workers.pl";
import cs from "#translations/worker/passport-find-workers.cs";
import de from "#translations/worker/passport-find-workers.de";

// The Find Workers part of the passport: the preview of the card, the switches, the consent dialog and the toasts.
export const en = {
  willSee: "Companies will see",
  neverSee: "Companies will never see",
  preview: "Preview of your card",
  visibilityFailed: "Your Find Workers card was not changed",
  sectionsFailed: "Your card sections were not changed",
  fullProfileFailed: "Your full profile setting was not changed",
  sections: {
    training: { label: "Training", description: "Courses and qualifications, with the provider and the year." },
    employmentHistory: { label: "Employment history", description: "Roles, countries and months; never the employer's name." },
    industries: { label: "Preferred industries", description: "With your preferred employment types." },
  },
  turnedOn: "Your card is visible in Find Workers",
  staysOn: "Your card stays visible in Find Workers",
  turnOffAnyTime: "You can turn it off at any time.",
  turnedOff: "Your card is hidden from Find Workers",
  turnedOffDescription: "Companies no longer find you. Your conversations stay.",
  fullOn: "Companies can now open your full profile",
  fullOnDescription: "Every company that opens it appears in your access log.",
  fullOff: "Your full profile is hidden again",
  fullOffDescription: "Companies see your card without your name.",
  sectionsSaved: "Your card sections were saved",
  showCard: "Show my card in Find Workers",
  notVisible: "Not visible: companies cannot find you",
  hiddenByAccount: "Hidden while your account is suspended or being deleted",
  visibleSince: (date: string) => `Visible since ${date}`,
  visibleSinceToday: "Visible since today",
  unavailable: "Find Workers cannot be turned on at the moment.",
  confirmBy: (date: string) =>
    `Please confirm by ${date} that your card should stay in Find Workers. Without an answer it is hidden on that date.`,
  keepVisible: "Keep my card visible",
  alsoShow: "Also show on my card",
  fullLabel: "Make my full profile visible to companies",
  fullOnState: "On: companies with a paid plan can open your name, city, experience and documents. Each opening is in your access log.",
  fullOffState: "Off: companies see your card without your name or documents.",
  fullDialogTitle: "Make your full profile visible?",
  fullDialogWho:
    "Employers, recruitment companies and staffing companies with a paid plan will be able to open your full profile from your card: your name, city, headline, occupation, experience, skills, languages, employment history with employer names, training, work authorisation, and the CV and certificates you uploaded.",
  fullDialogLog:
    "Every company that opens it or downloads a document appears in your access log. You can turn this off at any time, and it turns off when you hide your card.",
  makeVisible: "Make it visible",
  showDialogTitle: "Show your card in Find Workers?",
  showDialogBody:
    "Employers and recruitment companies will see your card without your name, photo, contact details or documents. You can turn it off at any time, and we ask you once a year whether it should stay.",
  consentWording: "Consent wording",
  documentVersion: (title: string, version: number) => `${title}, version ${version}`,
  draft: "Draft",
  confirm: "Confirm",
};

export const passportFindWorkersMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-find-workers.lt"),
  ar: () => import("./passport-find-workers.ar"),
  pl: () => import("./passport-find-workers.pl"),
  cs: () => import("./passport-find-workers.cs"),
  de: () => import("./passport-find-workers.de"),
});
