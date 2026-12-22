import { defineMessages } from "@/lib/i18n/messages";

// The titles of the submission pages that could not be read.
export const en = {
  requirementCandidates: "The candidates could not be loaded",
  newSubmission: "The submission form could not be loaded",
  partnerCandidates: "Your candidates could not be loaded",
  request: "This submission request could not be loaded",
  requests: "Your submission requests could not be loaded",
};

export const submissionErrorMessages = await defineMessages(en, {
  lt: () => import("./submission-errors.lt"),
  ar: () => import("./submission-errors.ar"),
  pl: () => import("./submission-errors.pl"),
  cs: () => import("./submission-errors.cs"),
  de: () => import("./submission-errors.de"),
});
