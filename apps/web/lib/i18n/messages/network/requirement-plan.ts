import { defineMessages } from "@/lib/i18n/messages";

// What the plan says about workforce requirements (FR-M4): the plan with several destination countries, and the way to
// make room under the limit of open requirements.
export const en = {
  multiCountryOn: (plan: string) => `Several destination countries are available on ${plan}.`,
  multiCountryHigher: "Several destination countries are available on a higher plan.",
  makeRoom: "Pause or close an open requirement to make room.",
};

export const requirementPlanTexts = await defineMessages(en, {
  lt: () => import("./requirement-plan.lt"),
  ar: () => import("./requirement-plan.ar"),
  pl: () => import("./requirement-plan.pl"),
  cs: () => import("./requirement-plan.cs"),
  de: () => import("./requirement-plan.de"),
});
