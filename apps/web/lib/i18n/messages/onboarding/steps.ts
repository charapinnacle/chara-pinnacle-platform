import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/onboarding/steps.lt";
import ar from "#translations/onboarding/steps.ar";
import pl from "#translations/onboarding/steps.pl";
import cs from "#translations/onboarding/steps.cs";
import de from "#translations/onboarding/steps.de";

// The step indicator of onboarding: the steps of each journey, what each partner step asks for, and the words screen
// readers hear for the state of a step.
export const en = {
  journeys: {
    company: ["Company", "Security", "Ready"],
    partner: ["Company", "Where you serve", "What you offer", "Commitments", "Security", "Ready"],
    worker: ["Your profile", "Ready"],
  },
  partnerHints: [
    "Name, country and registration",
    "The countries you work with",
    "Occupations and how you recruit",
    "The employer-pays commitment",
    "Two-step verification",
    "Submit for review",
  ],
  stepOf: (step: number, total: number) => `Step ${step} of ${total}: `,
  done: "done",
  moreInformationRequested: "More information requested",
  moreInformationRequestedNote: "more information requested",
  settingUp: "Setting up your account",
  eachStepSaved: "Each step is saved when you continue. Our team reviews your company before it is listed.",
};

export const onboardingStepsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./steps.lt"),
  ar: () => import("./steps.ar"),
  pl: () => import("./steps.pl"),
  cs: () => import("./steps.cs"),
  de: () => import("./steps.de"),
});
