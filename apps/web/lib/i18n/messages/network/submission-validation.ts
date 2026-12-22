import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/submission-validation.lt";
import ar from "#translations/network/submission-validation.ar";
import pl from "#translations/network/submission-validation.pl";
import cs from "#translations/network/submission-validation.cs";
import de from "#translations/network/submission-validation.de";

// The field errors of a submitted candidate's stage change and internal note.
export const en = {
  chooseStage: "Choose a stage.",
  reasonAtLeast: (min: number) => `Enter a reason of at least ${min} characters`,
  enterNote: "Enter a note.",
  noteAtMost: (max: number) => `Note must be at most ${max} characters`,
};

export const submissionValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./submission-validation.lt"),
  ar: () => import("./submission-validation.ar"),
  pl: () => import("./submission-validation.pl"),
  cs: () => import("./submission-validation.cs"),
  de: () => import("./submission-validation.de"),
});
