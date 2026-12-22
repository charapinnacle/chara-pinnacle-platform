import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/page-errors.lt";
import ar from "#translations/worker/page-errors.ar";
import pl from "#translations/worker/page-errors.pl";
import cs from "#translations/worker/page-errors.cs";
import de from "#translations/worker/page-errors.de";

// The titles of the pages that replace a worker page whose data could not be read.
export const en = {
  applications: "Your applications could not be loaded",
  following: "Your followed companies could not be loaded",
  apply: "The application form could not be loaded",
  saved: "Your saved vacancies could not be loaded",
};

export const workerPageErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./page-errors.lt"),
  ar: () => import("./page-errors.ar"),
  pl: () => import("./page-errors.pl"),
  cs: () => import("./page-errors.cs"),
  de: () => import("./page-errors.de"),
});
