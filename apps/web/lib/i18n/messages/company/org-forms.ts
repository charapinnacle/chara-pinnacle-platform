import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-forms.lt";
import ar from "#translations/company/org-forms.ar";
import pl from "#translations/company/org-forms.pl";
import cs from "#translations/company/org-forms.cs";
import de from "#translations/company/org-forms.de";

// The company details: the Company step of onboarding and the form of the company profile, which share their labels.
export const en = {
  couldNotCreate: "Could not create the company",
  created: "Your company was created.",
  similarName: `An organisation with a similar name already exists on ${BRAND_NAME}.`,
  continue: "Continue",
  legalName: "Legal company name",
  displayName: "Display name (optional)",
  displayNameForPartners: "The name employers and other companies see. Defaults to the legal name.",
  displayNameForCandidates: "The name candidates see. Defaults to the legal name.",
  displayNameOnProfile: "The name employers see on your profile. Defaults to the legal name.",
  displayNameOnVacancies: "The name candidates see on your vacancies. Defaults to the legal name.",
  countryBased: "Country where you are based",
  country: "Country",
  chooseCountry: "Choose a country",
  industry: "Industry",
  chooseIndustry: "Choose an industry",
  industryNoMatch: 'No match. Type "other" to name your own.',
  yourIndustry: "Your industry",
  yourIndustryHint: "In a few words, for example drone inspection. We use it to grow the list.",
  website: "Website (optional)",
  about: "About your company",
  aboutOptional: "About your company (optional)",
  aboutForOnboarding: (min: number, count: string) =>
    `At least ${min} characters: what you do and for whom. Plain text; line breaks are kept. ${count}.`,
  aboutForEmployers: (min: number, count: string) =>
    `At least ${min} characters, shown to employers on your profile. Line breaks are kept. ${count}.`,
  aboutForCandidates: (count: string) => `Plain text, shown to candidates on your vacancies. Line breaks are kept. ${count}.`,
  identifierPartner: "Company registration number, VAT number or other identifier",
  identifierEmployer: "Company registration number or VAT number (optional until you choose a plan)",
  identifierHelp:
    "We use it to give each company one free trial. 4 to 32 letters and digits, for example DE123456789 (VAT) or HRB12345 (company register); spaces, dots, hyphens and slashes are ignored.",
  partnerIdentifierHelp:
    "Our team checks it before your company is listed. 4 to 32 letters and digits, for example DE123456789 (VAT) or HRB12345 (company register); spaces, dots, hyphens and slashes are ignored.",
  identifierKind: "Type of identifier",
  chooseType: "Choose a type",
  companyDetails: "Company details",
  companyType: (type: string) => `Company type: <strong>${type}</strong>. You chose it when you signed up; only our team can correct it.`,
  registration: "Registration",
  company: "Company",
  creating: "Creating company...",
  couldNotSave: "Could not save the company profile",
  legalNameLocked: "It cannot be changed once a payment has been started for the company.",
  legalNameOpen: "It can be changed until a payment is started for the company.",
  city: "City (optional)",
  cityHint: "Choose the country first: City then suggests its cities, and takes any city you type.",
  typeCity: "Type a city",
  noSuggestion: "No suggestion",
  saved: "Company profile saved",
  saving: "Saving...",
  saveProfile: "Save profile",
};

export const orgFormsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-forms.lt"),
  ar: () => import("./org-forms.ar"),
  pl: () => import("./org-forms.pl"),
  cs: () => import("./org-forms.cs"),
  de: () => import("./org-forms.de"),
});
