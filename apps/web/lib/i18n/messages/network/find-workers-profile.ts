import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/find-workers-profile.lt";
import ar from "#translations/network/find-workers-profile.ar";
import pl from "#translations/network/find-workers-profile.pl";
import cs from "#translations/network/find-workers-profile.cs";
import de from "#translations/network/find-workers-profile.de";

// The full profile of a worker that a company opens from Find Workers, and the refusals of downloading one of its documents.
export const en = {
  title: "Worker profile",
  refusals: {
    plan: "Full worker profiles are part of the paid plans that include Find Workers.",
    rate_limited: "Too many profiles opened in a short time. Please wait a minute and try again.",
    direct_hiring_blocked: "Direct hiring from this worker's country to your country is not allowed, so the full profile is not shown.",
    direct_hiring_partner_required:
      "Hiring from this worker's country to your country needs a licensed recruitment partner, so the full profile is not shown.",
  },
  cannotOpen: "This profile cannot be opened.",
  seePlans: "See plans",
  availableNow: "Available now",
  availableFrom: (date: string) => `Available from ${date}`,
  notAvailable: "Not available",
  notice:
    "This worker chose to show the full profile to companies. Your opening and any download appear in the worker's access log. Use these details only for recruitment.",
  overview: "Overview",
  employmentHistory: "Employment history",
  education: "Education",
  training: "Training and qualifications",
  workAuthorisation: "Work authorisation",
  documents: "Documents",
  occupation: "Occupation",
  experience: "Experience",
  availability: "Availability",
  wantsToWorkIn: "Wants to work in",
  skills: "Skills",
  languages: "Languages",
  years: (years: number) => plural("en", years, { one: `${years} year`, other: `${years} years` }),
  until: (date: string) => `until ${date}`,
  noDocuments: "This worker has not uploaded a CV or certificate yet.",
  cv: "CV",
  certificate: "Certificate",
  document: {
    unavailable: "This document is no longer available.",
    notScanned: "This file is still being checked and cannot be opened yet.",
  },
};

export const findWorkersProfileMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-workers-profile.lt"),
  ar: () => import("./find-workers-profile.ar"),
  pl: () => import("./find-workers-profile.pl"),
  cs: () => import("./find-workers-profile.cs"),
  de: () => import("./find-workers-profile.de"),
});
