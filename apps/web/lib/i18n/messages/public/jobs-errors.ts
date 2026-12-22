import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of Find jobs and of a public vacancy.
export const en = { vacanciesNotLoaded: "The vacancies could not be loaded", vacancyNotLoaded: "The vacancy could not be loaded" };

export const jobErrorMessages = await defineMessages(en, {
  lt: () => import("./jobs-errors.lt"),
  ar: () => import("./jobs-errors.ar"),
  pl: () => import("./jobs-errors.pl"),
  cs: () => import("./jobs-errors.cs"),
  de: () => import("./jobs-errors.de"),
});
