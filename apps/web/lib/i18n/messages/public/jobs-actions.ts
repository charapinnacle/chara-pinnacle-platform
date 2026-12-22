import { defineMessages } from "@/lib/i18n/messages";

// Apply and Save on a vacancy, with what Save tells when it is done or fails.
export const en = {
  applyNow: "Apply now",
  saveJob: "Save job",
  saved: "Saved",
  savedToast: "Vacancy saved",
  removedToast: "Vacancy removed from your saved list",
  notChanged: "Your saved vacancies were not changed",
};

export const jobActionMessages = await defineMessages(en, {
  lt: () => import("./jobs-actions.lt"),
  ar: () => import("./jobs-actions.ar"),
  pl: () => import("./jobs-actions.pl"),
  cs: () => import("./jobs-actions.cs"),
  de: () => import("./jobs-actions.de"),
});
