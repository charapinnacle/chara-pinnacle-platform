import { defineMessages } from "@/lib/i18n/messages";

// The name of each stage of an application, as the candidate, the employer and the console show it, the name shown for
// a candidate who has deleted their account, and the filter of a list by stage. "Not selected" is what everyone reads for
// the stored value rejected.
export const en = {
  status: {
    applied: "Applied",
    viewed: "Viewed",
    shortlisted: "Shortlisted",
    interview: "Interview",
    offer: "Offer",
    hired: "Hired",
    rejected: "Not selected",
    withdrawn: "Withdrawn",
  },
  formerCandidate: "Former candidate",
  filter: { label: "Filter by stage", all: "All stages", apply: "Apply filter" },
};

export const applicationStageMessages = await defineMessages(en, {
  lt: () => import("./application-stages.lt"),
  ar: () => import("./application-stages.ar"),
  pl: () => import("./application-stages.pl"),
  cs: () => import("./application-stages.cs"),
  de: () => import("./application-stages.de"),
});
