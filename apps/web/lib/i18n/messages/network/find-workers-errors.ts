import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of Find Workers, Find Employers and the public Find Workers and Request Workers pages.
export const en = {
  workers: "The workers could not be loaded",
  employers: "The employers could not be loaded",
  page: "The page could not be loaded",
};

export const findWorkersErrorMessages = await defineMessages(en, {
  lt: () => import("./find-workers-errors.lt"),
  ar: () => import("./find-workers-errors.ar"),
  pl: () => import("./find-workers-errors.pl"),
  cs: () => import("./find-workers-errors.cs"),
  de: () => import("./find-workers-errors.de"),
});
