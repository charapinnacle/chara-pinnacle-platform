import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/partners-profile.lt";
import ar from "#translations/public/partners-profile.ar";
import pl from "#translations/public/partners-profile.pl";
import cs from "#translations/public/partners-profile.cs";
import de from "#translations/public/partners-profile.de";

// The public workforce profile of a partner and its page: the sections of the profile, the viewer's actions and the page
// that replaces a profile that is not available. English counts the platform hires without a singular, as it always did.
export const en = {
  page: {
    tooManyRequests: "Too many requests",
    rateLimited: "Too many requests, please try again in a minute",
    reportCompany: "Report company",
    reportFeeDemand: "Report a fee demand",
    sendInquiry: "Send inquiry",
    contactCompany: "Contact this company",
    requestWorkforce: "Request workforce",
    stepUp: "Owners and admins write to partners after the two-step check.",
    editProfile: "Edit profile",
    signInToContact: "Sign in to contact",
  },
  notFound: { title: "Profile not available", heading: "This profile is not available" },
  view: {
    kindBasedIn: (kind: string, country: string) => `${kind} · Based in ${country}`,
    served: { recruitment_company: "Recruits for", staffing_company: "Supplies workers for" },
    recruitmentType: "Recruitment type",
    supplyType: "Supply type",
    staffingTypes: "Staffing types",
    yearsOperating: "Years operating",
    operatingSince: (year: number) => `Operating since ${year}`,
    companySize: "Company size",
    website: "Website",
    overview: "Overview",
    whereWeServe: "Where we serve",
    basedIn: "Based in",
    sourcesFrom: "Sources workers from",
    noneListed: "None listed",
    lastUpdated: (date: string) => `Last updated <time>${date}</time>`,
    industriesAndOccupations: "Industries and occupations",
    industries: "Industries",
    occupations: "Occupations",
    workforceCapacity: "Workforce capacity",
    signInToSee: "<link>Sign in</link> to see the workers available and the monthly capacity.",
    noAvailability: "No current availability listed",
    listingTitle: (occupation: string, country: string) => `${occupation} from ${country}`,
    listingLine: (available: string, monthly: string, date: string) => `${available} available, ${monthly} a month, from <time>${date}</time>`,
    confirmedOn: (date: string) => `Confirmed on <time>${date}</time>`,
    standardTerms: "Standard terms",
    noStandardTerms: "No standard terms stated",
    feeInResponse: "The fee for a job order is stated in the response to it.",
    trackRecord: "Track record",
    platformHires: (count: number) => `<count>${formatCount(count, "en")}</count> hires through ${BRAND_NAME}`,
    statedByCompany: "Stated by the company",
    languages: "Languages",
    commitment: "Commitment",
    commitmentAccepted: (name: string) => `${name} has accepted the employer-pays commitment.`,
    readCommitment: "Read the employer-pays commitment",
    listSeparator: ", ",
  },
};

export const partnersProfileMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partners-profile.lt"),
  ar: () => import("./partners-profile.ar"),
  pl: () => import("./partners-profile.pl"),
  cs: () => import("./partners-profile.cs"),
  de: () => import("./partners-profile.de"),
});
