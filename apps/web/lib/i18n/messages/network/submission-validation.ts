import { defineMessages } from "@/lib/i18n/messages";

// The field errors of a submitted candidate's stage change and internal note.
export const en = {
  chooseStage: "Choose a stage.",
  reasonAtLeast: (min: number) => `Enter a reason of at least ${min} characters`,
  enterNote: "Enter a note.",
  noteAtMost: (max: number) => `Note must be at most ${max} characters`,
};

export const submissionValidationMessages = await defineMessages(en, {
  lt: () => import("./submission-validation.lt"),
  ar: () => import("./submission-validation.ar"),
  pl: () => import("./submission-validation.pl"),
  cs: () => import("./submission-validation.cs"),
  de: () => import("./submission-validation.de"),
});
