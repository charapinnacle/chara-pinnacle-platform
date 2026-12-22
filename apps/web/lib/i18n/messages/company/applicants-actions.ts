import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/applicants-actions.lt";
import ar from "#translations/company/applicants-actions.ar";
import pl from "#translations/company/applicants-actions.pl";
import cs from "#translations/company/applicants-actions.cs";
import de from "#translations/company/applicants-actions.de";

// What the applicant actions and the export answer when they refuse, and the header row of the exported CSV file.
export const en = {
  notFound: "This applicant could not be found.",
  notes: {
    readOnly: "Your organisation has no active paid plan, so notes cannot be added.",
    suspended: "Your organisation is suspended, so notes cannot be added.",
    invalid: "The note could not be saved. Check it and try again.",
    rateLimited: "Too many changes were made today. Try again tomorrow.",
  },
  documents: {
    unavailable: "This document is no longer available.",
    notScanned: "This file is still being checked and cannot be opened yet.",
  },
  stages: {
    alreadyMoved: "This applicant was already moved. Reload to see the current stage",
    suspended: "Your organisation is suspended, so stages cannot be changed.",
    readOnly: "Your organisation has no active paid plan, so stages cannot be changed.",
    noShortlisting: "Your plan does not include shortlisting.",
    noteTooLong: "The note is too long.",
    notAllowedFrom: (stage: string) => `Not allowed from ${stage}`,
    notAllowedFromCurrent: "Not allowed from its current stage",
  },
  export: {
    notFound: "Not found",
    notInPlan: "Your plan does not include the CSV export.",
    tooManyRows: "There are too many applicants to export at once. Filter by stage.",
  },
  csvHeader: ["Candidate", "Stage", "Applied", "Completeness (%)", "Documents"],
};

export const applicantsActionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./applicants-actions.lt"),
  ar: () => import("./applicants-actions.ar"),
  pl: () => import("./applicants-actions.pl"),
  cs: () => import("./applicants-actions.cs"),
  de: () => import("./applicants-actions.de"),
});
