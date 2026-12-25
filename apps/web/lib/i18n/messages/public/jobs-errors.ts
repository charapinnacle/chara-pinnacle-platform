import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/jobs-errors.lt";
import ar from "#translations/public/jobs-errors.ar";
import pl from "#translations/public/jobs-errors.pl";
import cs from "#translations/public/jobs-errors.cs";
import de from "#translations/public/jobs-errors.de";

// The titles of the error pages of Find jobs and of a public vacancy.
export const en = { vacanciesNotLoaded: "The vacancies could not be loaded", vacancyNotLoaded: "The vacancy could not be loaded" };

export const jobErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-errors.lt"),
  ar: () => import("./jobs-errors.ar"),
  pl: () => import("./jobs-errors.pl"),
  cs: () => import("./jobs-errors.cs"),
  de: () => import("./jobs-errors.de"),
});
