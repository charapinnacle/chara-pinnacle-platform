import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/apply-form.lt";
import ar from "#translations/worker/apply-form.ar";
import pl from "#translations/worker/apply-form.pl";
import cs from "#translations/worker/apply-form.cs";
import de from "#translations/worker/apply-form.de";

// The apply form, its errors, the cross-border notice, the direct-hiring rule of the candidate's country and the notice of a
// vacancy that no longer takes applications. The limits of the errors are the settings of the database.
export const en = {
  failureTitle: "Could not submit your application",
  coverNote: "Cover note (optional)",
  documents: "Documents to share",
  noDocuments: "You have no documents yet. You can still apply, or <link>add documents first</link>.",
  consent: (employer: string) => `I agree to share the selected documents with ${employer} for this application`,
  submitting: "Submitting",
  submit: "Submit application",
  crossBorder:
    "Cross-border hiring can be subject to legal requirements, such as work permits and visas. Check what applies to you and to the employer's country before you accept an offer.",
  errors: {
    coverNoteTooLong: (max: number) => `Cover note must be at most ${max} characters`,
    tooManyDocuments: (max: number) => `Select at most ${max} documents`,
    consentRequired: "Confirm that you agree to share the selected documents.",
  },
  hiringRules: {
    region: "Hiring rules for your country",
    headings: {
      licensed_partner_required: "Apply through a licensed recruitment partner",
      blocked: "Direct applications are not possible from your country",
    },
    findLicensedPartners: "Find licensed recruitment partners",
  },
  notAccepting: "This vacancy is no longer accepting applications",
  findVacancies: "Find vacancies",
};

export const applyFormMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./apply-form.lt"),
  ar: () => import("./apply-form.ar"),
  pl: () => import("./apply-form.pl"),
  cs: () => import("./apply-form.cs"),
  de: () => import("./apply-form.de"),
});
