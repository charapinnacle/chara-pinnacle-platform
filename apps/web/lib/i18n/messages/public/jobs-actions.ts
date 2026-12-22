import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/jobs-actions.lt";
import ar from "#translations/public/jobs-actions.ar";
import pl from "#translations/public/jobs-actions.pl";
import cs from "#translations/public/jobs-actions.cs";
import de from "#translations/public/jobs-actions.de";

// Apply and Save on a vacancy, with what Save tells when it is done or fails.
export const en = {
  applyNow: "Apply now",
  saveJob: "Save job",
  saved: "Saved",
  savedToast: "Vacancy saved",
  removedToast: "Vacancy removed from your saved list",
  notChanged: "Your saved vacancies were not changed",
};

export const jobActionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-actions.lt"),
  ar: () => import("./jobs-actions.ar"),
  pl: () => import("./jobs-actions.pl"),
  cs: () => import("./jobs-actions.cs"),
  de: () => import("./jobs-actions.de"),
});
