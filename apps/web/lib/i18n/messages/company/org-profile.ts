import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-profile.lt";
import ar from "#translations/company/org-profile.ar";
import pl from "#translations/company/org-profile.pl";
import cs from "#translations/company/org-profile.cs";
import de from "#translations/company/org-profile.de";

// The company profile page: its sections, the review notice of a listed partner and who records the identifier where.
export const en = {
  title: "Company profile",
  descriptionPartner: "Employers see the display name, website and description on your profile. The legal name is not shown.",
  descriptionEmployer:
    "Candidates see the display name, country, industry and website on your vacancies. The legal name is not shown.",
  identifierFallback: "Identifier",
  noIdentifier: "No company registration number or VAT number is recorded yet.",
  sections: {
    logo: "Company logo",
    details: "Company details",
    companyPage: "Company page",
    identifier: "Company identifier",
  },
  listedNotice: (name: string) =>
    `Changing the legal name or the company identifier sends ${name} back to review; it stays listed until our team has decided. The display name, website and description change at once.`,
  profileSections: "Profile sections",
  onThisPage: "On this page",
  onlyNumber: "Only the number is shown: no one sees who follows your company.",
  identifierLocked: "It cannot be changed once a payment has been started for the company.",
  youCorrectHere: "You correct it here.",
  ownerCorrectsHere: "The owner corrects it on this page.",
  youRecordOnBilling: "You record or correct it on the billing page.",
  ownerRecordsOnBilling: "The owner records or corrects it on the billing page.",
  goToBilling: "Go to billing",
};

export const orgProfileMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-profile.lt"),
  ar: () => import("./org-profile.ar"),
  pl: () => import("./org-profile.pl"),
  cs: () => import("./org-profile.cs"),
  de: () => import("./org-profile.de"),
});
