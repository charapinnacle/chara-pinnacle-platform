import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/moderation/suspended.lt";
import ar from "#translations/moderation/suspended.ar";
import pl from "#translations/moderation/suspended.pl";
import cs from "#translations/moderation/suspended.cs";
import de from "#translations/moderation/suspended.de";

// The notice on the pages of a suspended organisation, one whole sentence per page subject, and the pages of a signed-in
// account without access (/forbidden) or a suspended one (/suspended).
export const en = {
  applicantsTitle: "Applicants",
  seeDecision: "See the decision and appeal",
  subjects: {
    applicants: "This organisation is suspended, so its applicants are not available.",
    "job orders": "This organisation is suspended, so its job orders are not available.",
    details: "This organisation is suspended, so its details are not available.",
    matches: "This organisation is suspended, so its matches are not available.",
    responses: "This organisation is suspended, so its responses are not available.",
    "saved partners": "This organisation is suspended, so its saved partners are not available.",
    "workforce requirements": "This organisation is suspended, so its workforce requirements are not available.",
    "candidate submissions": "This organisation is suspended, so its candidate submissions are not available.",
    "team members": "This organisation is suspended, so its team members are not available.",
    vacancies: "This organisation is suspended, so its vacancies are not available.",
    analytics: "This organisation is suspended, so its analytics are not available.",
    invitations: "This organisation is suspended, so its invitations are not available.",
    figures: "This organisation is suspended, so its figures are not available.",
    "worker search": "This organisation is suspended, so it cannot search for workers.",
    "employer search": "This organisation is suspended, so it cannot search for employers.",
  },
  noAccessTitle: "No access",
  noAccessHeading: "You do not have access to this page",
  noAccessDescription: "Your account does not have the role this page needs.",
  backToDashboard: "Back to your dashboard",
  suspendedTitle: "Account suspended",
  suspendedHeading: "Your account is suspended",
  suspendedDescription: "See the email we sent you for the reasons and how to respond.",
};

export const suspendedMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./suspended.lt"),
  ar: () => import("./suspended.ar"),
  pl: () => import("./suspended.pl"),
  cs: () => import("./suspended.cs"),
  de: () => import("./suspended.de"),
});
