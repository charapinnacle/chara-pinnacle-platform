import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/onboarding/step-controls.lt";
import ar from "#translations/onboarding/step-controls.ar";
import pl from "#translations/onboarding/step-controls.pl";
import cs from "#translations/onboarding/step-controls.cs";
import de from "#translations/onboarding/step-controls.de";

// The controls of the partner steps, which Client Components show: Back, what our team checks, and the submission for
// review on Ready.
export const en = {
  back: "Back",
  reviewChecksHeading: "What our team checks",
  submit: {
    failureTitle: "Could not submit your company for review",
    submitting: "Submitting...",
    submitAgain: "Submit again for review",
    submit: "Submit for review",
  },
};

export const stepControlMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./step-controls.lt"),
  ar: () => import("./step-controls.ar"),
  pl: () => import("./step-controls.pl"),
  cs: () => import("./step-controls.cs"),
  de: () => import("./step-controls.de"),
});
