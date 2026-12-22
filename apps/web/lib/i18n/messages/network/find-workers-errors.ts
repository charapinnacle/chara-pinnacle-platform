import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/find-workers-errors.lt";
import ar from "#translations/network/find-workers-errors.ar";
import pl from "#translations/network/find-workers-errors.pl";
import cs from "#translations/network/find-workers-errors.cs";
import de from "#translations/network/find-workers-errors.de";

// The titles of the error pages of Find Workers, Find Employers and the public Find Workers and Request Workers pages.
export const en = {
  workers: "The workers could not be loaded",
  employers: "The employers could not be loaded",
  page: "The page could not be loaded",
};

export const findWorkersErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-workers-errors.lt"),
  ar: () => import("./find-workers-errors.ar"),
  pl: () => import("./find-workers-errors.pl"),
  cs: () => import("./find-workers-errors.cs"),
  de: () => import("./find-workers-errors.de"),
});
