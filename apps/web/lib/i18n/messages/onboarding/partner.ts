import { BRAND_NAME } from "@/lib/brand";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/onboarding/partner.lt";
import ar from "#translations/onboarding/partner.ar";
import pl from "#translations/onboarding/partner.pl";
import cs from "#translations/onboarding/partner.cs";
import de from "#translations/onboarding/partner.de";

const B = BRAND_NAME;

// How long a review usually takes, in working days, after "takes" in each language.
const enDays = (days: number) => plural("en", days, { one: "one working day", other: `${days} working days` });

// The steps after Company for a recruitment or staffing company (FR-J1): Where you serve, What you offer, Commitments,
// Security and Ready, the pending review, and the requests for information of staff (FR-J4).
export const en = {
  nextWhereYouServe: "Next: Where you serve",
  nextWhatYouOffer: "Next: What you offer",
  notOpen: (name: string) =>
    `This step is not open yet. ${name} is saved, and your company is not listed until you finish onboarding and our team has reviewed it. Come back to this page to continue.`,
  ownerChoosesOffer: (name: string) => `The owner or an admin of ${name} chooses what you offer. Come back to this page when they have.`,
  ownerChoosesCountries: (name: string) =>
    `The owner or an admin of ${name} chooses the countries where you serve. Come back to this page when they have.`,
  companyDetails: {
    title: "Your company details",
    description: "Our team checks these details in the review.",
    identifierHeading: "Company identifier",
    identifierKinds: { registration_number: "Company registration number", vat_number: "VAT number", other: "Other legal-entity identifier" },
    identifier: "Identifier",
    noIdentifier: "No company registration number or VAT number is recorded yet.",
    locked: "It cannot be changed once a payment has been started for the company.",
    ownerCorrects: "You correct it here.",
    otherCorrects: "The owner corrects it on this page.",
    backToReady: "Back to Ready",
  },
  whereYouServe: {
    title: "Where you serve",
    description: "Employers and job orders reach you through these countries, not through your address. Choose them from the list.",
  },
  whatYouOffer: {
    title: "What you offer",
    description: "Employers, job orders and the directories find you by the occupations you recruit or supply. Choose them from the list.",
  },
  commitments: {
    title: "Commitments",
    accepted: (name: string) => `${name} has accepted the employer-pays commitment. Workers never pay fees to get a job through ${B}.`,
    outdated: (name: string) =>
      `The employer-pays commitment has changed since ${name} accepted it. Workers never pay fees to get a job through ${B}, so every recruitment and staffing company accepts the current version.`,
    open: `Workers never pay fees to get a job through ${B}. Every recruitment and staffing company commits to this before it is listed.`,
    draft: "Draft - not yet approved by legal counsel. The commitment below is a draft; you accept the version shown.",
    continue: "Continue",
    onlyOwner: (name: string) =>
      `Only the owner of ${name} can accept the commitment. Ask them to sign in and accept it, then come back to this page.`,
  },
  security: {
    owner: (name: string) =>
      `As the owner of ${name} you will manage its team, billing, job orders and candidates, so ${B} asks for a code from an authenticator app before you open them. It takes about a minute.`,
    admin: (name: string) =>
      `As an admin of ${name} you will manage its team, billing, job orders and candidates, so ${B} asks for a code from an authenticator app before you open them. It takes about a minute.`,
  },
  codeForWorkforce: "Enter your two-step code to add your available workforce",
  codeForLicences: "Enter your two-step code to add your licences",
  reopen: {
    company: "Change your company details",
    where_you_serve: "Change where you serve",
    commitments: "Review the commitment",
    licences: "Update your licences",
  },
  ready: {
    title: "Submit your company for review",
    againTitle: "Submit your company again",
    description: (name: string, days: number) =>
      `Our team reviews ${name} before it is listed in the partner directories. A review usually takes ${enDays(days)}.`,
    infoRequested: {
      company: "Our team asked for more information about your company details. Check and update that step, then submit your company again.",
      where_you_serve:
        "Our team asked for more information about where you serve and what you offer. Check and update that step, then submit your company again.",
      commitments:
        "Our team asked for more information about the employer-pays commitment. Check and update that step, then submit your company again.",
      licences: "Our team asked for more information about your licences. Check and update that step, then submit your company again.",
      none: "Our team asked for more information about your company. Check and update your details, then submit your company again.",
    },
    messageFromTeam: "Message from our team",
    availabilityHeading: "Your available workforce",
    availabilityText:
      "The workers you can supply now, per occupation and source country, for example 40 welders from the Philippines. Employers find you by them. You can change them any time on your workforce profile.",
    availabilityTextStaffing:
      "The workers you can supply now, per occupation and source country, for example 40 welders from the Philippines. Employers find you by them. You can change them any time on your workforce profile. List at least one group before you submit.",
    agencyLicenceHeading: "Your agency licence",
    recruitmentLicenceHeading: "Your recruitment licence",
    agencyLicenceText:
      "A staffing company needs at least one current agency licence before it submits: the permit that lets you lease workers to employers, such as a German temporary agency work permit. Only our team sees it.",
    recruitmentLicenceText:
      "A recruitment company needs at least one current licence before it submits: the licence to recruit and place workers, such as an Overseas Employment Promoter licence in Pakistan or a DMW licence in the Philippines. Only our team sees it.",
    seeLicences: "See the licences on the workforce profile",
    memberSubmits: (name: string) => `The owner or an admin of ${name} submits the company for review.`,
  },
  pending: {
    title: "Your company is waiting for review",
    description: (name: string, days: number) =>
      `Our team is reviewing ${name}. A review usually takes ${enDays(days)}. Until it is done, your company is not shown to employers.`,
    descriptionListed: (name: string, days: number) =>
      `Our team is reviewing ${name}. A review usually takes ${enDays(days)}. Your company stays listed while our team reviews the change.`,
    nextHeading: "What you can do now",
    tiles: {
      profile: { title: "Complete your workforce profile", text: "Check the countries and occupations employers will find you by." },
      plan: { title: "Choose a plan", text: "Compare the plans for your company." },
      invite: { title: "Invite your team", text: "Keep your profile and listings up to date together." },
      dashboard: { title: "Go to your dashboard", text: "See where your review stands." },
    },
  },
};

export const partnerOnboardingMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partner.lt"),
  ar: () => import("./partner.ar"),
  pl: () => import("./partner.pl"),
  cs: () => import("./partner.cs"),
  de: () => import("./partner.de"),
});
