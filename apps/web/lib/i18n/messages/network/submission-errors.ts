import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-errors.lt";
import ar from "#translations/network/submission-errors.ar";
import pl from "#translations/network/submission-errors.pl";
import cs from "#translations/network/submission-errors.cs";
import de from "#translations/network/submission-errors.de";

// The titles of the submission pages that could not be read.
export const en = {
  requirementCandidates: "The candidates could not be loaded",
  newSubmission: "The submission form could not be loaded",
  partnerCandidates: "Your candidates could not be loaded",
  request: "This submission request could not be loaded",
  requests: "Your submission requests could not be loaded",
};

export const submissionErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-errors.lt"),
  ar: () => import("./submission-errors.ar"),
  pl: () => import("./submission-errors.pl"),
  cs: () => import("./submission-errors.cs"),
  de: () => import("./submission-errors.de"),
});
