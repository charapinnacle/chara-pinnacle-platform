import { defineMessages } from "@/lib/i18n/messages";

// The errors of the stage change, the bulk selection and the internal note, and the names of the decline reasons the
// employer chooses from. The note sent for a reason stays the English text of lib/validation/applicant.ts.
export const en = {
  chooseStage: "Choose a stage.",
  chooseReason: "Choose a reason.",
  enterReason: "Enter a reason.",
  reasonMin: (min: number) => `Reason must be at least ${min} characters`,
  noteMax: (max: number) => `Note must be at most ${max} characters`,
  selectionRange: (max: number) => `Select between 1 and ${max} applicants`,
  enterNote: "Enter a note.",
  declineReasons: {
    position_filled: "Position filled",
    qualifications_not_matching: "Qualifications do not match the requirements of this role",
    other: "Other",
  },
};

export const applicantsValidationMessages = await defineMessages(en, {
  lt: () => import("./applicants-validation.lt"),
  ar: () => import("./applicants-validation.ar"),
  pl: () => import("./applicants-validation.pl"),
  cs: () => import("./applicants-validation.cs"),
  de: () => import("./applicants-validation.de"),
});
