import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-validation.lt";
import ar from "#translations/company/org-validation.ar";
import pl from "#translations/company/org-validation.pl";
import cs from "#translations/company/org-validation.cs";
import de from "#translations/company/org-validation.de";

// The names of the company identifiers and the refusals of the company details, as the registration form, the profile
// page and their server actions give them.
export const en = {
  identifierKinds: {
    registration_number: "Company registration number",
    vat_number: "VAT number",
    other: "Other legal-entity identifier",
  },
  enterLegalName: "Enter the legal name of your company.",
  legalNameTooShort: "Legal name must be at least 2 characters.",
  legalNameTooLong: "Legal name must be 200 characters or fewer.",
  displayNameTooLong: "Display name must be 200 characters or fewer.",
  chooseCountry: "Choose the country of your company.",
  chooseIndustry: "Choose the industry of your company.",
  industryTooLong: "Industry must be 80 characters or fewer.",
  industryControl: "Industry cannot contain control characters.",
  websiteInvalid: "Enter a web address that starts with http:// or https://.",
  chooseIdentifierKind: "Choose the type of identifier.",
  identifierTooLong: "Identifier must be 64 characters or fewer.",
  identifierFormat: "Enter 4 to 32 letters or digits; spaces, dots, hyphens and slashes are ignored.",
  describeIndustry: "Describe your industry in a few words.",
  descriptionTooLong: (max: number) => `The description can have at most ${max} characters.`,
  descriptionControl: "Remove the control characters from the description.",
  descriptionTooShort: (min: number) => `Describe your company in at least ${min} characters.`,
  enterIdentifier: "Enter the registration number, VAT number or other identifier of your company.",
  cityTooLong: "City must be 100 characters or fewer.",
  cityControl: "City cannot contain control characters.",
};

export const orgValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-validation.lt"),
  ar: () => import("./org-validation.ar"),
  pl: () => import("./org-validation.pl"),
  cs: () => import("./org-validation.cs"),
  de: () => import("./org-validation.de"),
});
