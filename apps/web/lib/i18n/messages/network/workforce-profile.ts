import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-profile.lt";
import ar from "#translations/network/workforce-profile.ar";
import pl from "#translations/network/workforce-profile.pl";
import cs from "#translations/network/workforce-profile.cs";
import de from "#translations/network/workforce-profile.de";

// The workforce profile page of a recruitment or staffing company and its public profile preview: the header, the
// sections and their descriptions, and what a member reads instead of the forms.
export const en = {
  title: "Workforce profile",
  description:
    "Employers and job orders reach you through the countries where you serve and what you offer. Once your company is listed, everyone can see them on your profile.",
  previewLink: "Preview your public profile",
  boostLink: "Boost your profile",
  sections: {
    whereYouServe: "Where you serve",
    whatYouOffer: "What you offer",
    licences: "Licences",
    recruitingCapacity: "Recruiting capacity",
    availableWorkforce: "Available workforce",
    standardTerms: "Standard terms",
    trackRecord: "Track record",
  },
  whereYouServeDescription: "Where your workers come from and where you place them.",
  offerRecruitDescription: "The occupations you recruit for and how you work.",
  offerSupplyDescription: "The occupations you supply and how you work.",
  licencesRecruitDescription: `The licence or registration you hold for each country where you recruit. Seen only by ${BRAND_NAME} staff until verification is available.`,
  licencesSupplyDescription: `The licence or registration you hold for each country where you supply workers. Seen only by ${BRAND_NAME} staff until verification is available.`,
  availabilityRecruitDescription: (days: number) =>
    `The candidates you can put forward and recruit per occupation and source country. Signed-in users see each listing confirmed within the last ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })}.`,
  availabilitySupplyDescription: (days: number) =>
    `The workers on your payroll you can supply per occupation and source country. Signed-in users see each listing confirmed within the last ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })}.`,
  termsDescription: "The fee you usually charge, shown on your public profile. Each response to a job order states its own fee.",
  recordDescription: "What your company has done so far, shown on your public profile as stated by you.",
  terms: {
    occupations: "Occupations",
    industries: "Industries",
    languages: "Languages",
    recruitmentType: "Recruitment type",
    supplyType: "Supply type",
    staffingTypes: "Staffing types",
    companySize: "Company size",
    yearFounded: "Year founded",
  },
  notGiven: "Not given yet.",
  noTerms: "No standard terms stated",
  noRecord: "No track record stated",
  hires: (count: number) => `Hires through ${BRAND_NAME}: ${formatCount(count, "en")}`,
  hiresNote: `(counted by ${BRAND_NAME} from the responses employers selected)`,
  previewTitle: "Profile preview",
  previewPublic: "Preview - this is your public profile. <link>Open the public page</link>",
  previewNotPublic: "Preview - not public. Employers and visitors see this profile once your company is listed.",
  backToProfile: "Back to the workforce profile",
};

export const workforceProfileMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-profile.lt"),
  ar: () => import("./workforce-profile.ar"),
  pl: () => import("./workforce-profile.pl"),
  cs: () => import("./workforce-profile.cs"),
  de: () => import("./workforce-profile.de"),
});
