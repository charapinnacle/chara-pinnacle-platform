import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/partner-review-controls.lt";
import ar from "#translations/admin/partner-review-controls.ar";
import pl from "#translations/admin/partner-review-controls.pl";
import cs from "#translations/admin/partner-review-controls.cs";
import de from "#translations/admin/partner-review-controls.de";

// The controls of a partner review in the browser: the staff checklist, the three decisions with their dialogs and the
// button that opens the evidence of a licence.
export const en = {
  checklist: "Review checklist",
  staffChecks: {
    legalEntity: "Legal entity matches public register",
    website: "Website belongs to the company",
    licences: "Licences reviewed",
  },
  checklistRequired: "Tick every point of the checklist before you approve.",
  decisions: {
    approve: {
      open: "Approve and list",
      title: "List partner",
      confirm: "List partner",
      audience: "Kept in the review record. The company is told that it is listed, without this reason.",
    },
    request_info: {
      open: "Request information",
      title: "Request information",
      confirm: "Send request",
      audience: "The company reads this message with the step it reopens.",
    },
    decline: {
      open: "Decline",
      title: "Decline partner",
      confirm: "Decline partner",
      audience: "The company reads this statement of reasons. A decline is final.",
    },
  },
  notSaved: "The decision was not saved",
  stepToReopen: "Step to reopen",
  chooseAStep: "Choose a step",
  messageToCompany: "Message to the company",
  reasonRequired: (max: number) => `Required, 10 to ${max} characters.`,
  couldNotOpenFile: "Could not open the file",
  fileOpening: "The file is opening",
  openEvidence: "Open evidence",
  openEvidenceFor: (country: string) => `Open evidence for ${country}`,
};

export const partnerReviewControlMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partner-review-controls.lt"),
  ar: () => import("./partner-review-controls.ar"),
  pl: () => import("./partner-review-controls.pl"),
  cs: () => import("./partner-review-controls.cs"),
  de: () => import("./partner-review-controls.de"),
});
