import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/applicants-validation.lt";
import ar from "#translations/company/applicants-validation.ar";
import pl from "#translations/company/applicants-validation.pl";
import cs from "#translations/company/applicants-validation.cs";
import de from "#translations/company/applicants-validation.de";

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

export const applicantsValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./applicants-validation.lt"),
  ar: () => import("./applicants-validation.ar"),
  pl: () => import("./applicants-validation.pl"),
  cs: () => import("./applicants-validation.cs"),
  de: () => import("./applicants-validation.de"),
});
