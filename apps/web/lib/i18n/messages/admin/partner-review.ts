import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/admin/partner-review.lt";
import ar from "#translations/admin/partner-review.ar";
import pl from "#translations/admin/partner-review.pl";
import cs from "#translations/admin/partner-review.cs";
import de from "#translations/admin/partner-review.de";

// The texts of the partner review that the partner reads as well as staff (lib/validation/partner-review.ts,
// lib/actions/partner-review.ts): the steps staff may reopen, the review time, what staff check, the confirmation before a
// resubmission and the refusals of a submission. A review is never called a verification (decision 2.6).
export const en = {
  infoSteps: {
    company: "Company details",
    where_you_serve: "Where you serve and what you offer",
    commitments: "Employer-pays commitment",
    licences: "Licences",
  },
  reviewUsuallyTakes: (days: number) => `A review usually takes ${plural("en", days, { one: "one working day", other: `${days} working days` })}.`,
  reviewChecks: ["Your company name and registration number", "Your website", "The licences you declare"],
  resubmitLabel: "I have updated what our team asked about, or checked that nothing needs to change.",
  resubmitRequired: "Confirm that you have updated what our team asked about, or that nothing needs to change.",
  chooseStep: "Choose the step to reopen.",
  registrationClosed: "Registration for recruitment and staffing companies is not open at the moment.",
  organizationSuspended: "This organisation is suspended, so it cannot be submitted for review.",
  missingFields: {
    legal_entity_identifier: "Add your company registration number, VAT number or other identifier, then submit again.",
    sources_from: "Choose at least one country you source workers from, then submit again.",
    serves_market: "Choose at least one country you serve, then submit again.",
    occupations: "Choose at least one occupation you recruit or supply, then submit again.",
    recruitment_type: "Choose your recruitment type, then submit again.",
    staffing_types: "Choose at least one staffing type, then submit again.",
    employer_pays_commitment: "The owner needs to accept the current employer-pays commitment, then submit again.",
    agency_licence: "Add a current licence for your recruitment or staffing work, then submit again.",
    workforce_listing: "List at least one group of workers you can supply, then submit again.",
  },
};

export const partnerReviewMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partner-review.lt"),
  ar: () => import("./partner-review.ar"),
  pl: () => import("./partner-review.pl"),
  cs: () => import("./partner-review.cs"),
  de: () => import("./partner-review.de"),
});
