import { defineMessages } from "@/lib/i18n/messages";

// The titles of the pages that replace a worker page whose data could not be read.
export const en = {
  applications: "Your applications could not be loaded",
  following: "Your followed companies could not be loaded",
  apply: "The application form could not be loaded",
  saved: "Your saved vacancies could not be loaded",
};

export const workerPageErrorMessages = await defineMessages(en, {
  lt: () => import("./page-errors.lt"),
  ar: () => import("./page-errors.ar"),
  pl: () => import("./page-errors.pl"),
  cs: () => import("./page-errors.cs"),
  de: () => import("./page-errors.de"),
});
