import { defineMessages, plural } from "@/lib/i18n/messages";
import { formatCount } from "@/lib/i18n/format";
import lt from "#translations/public/companies.lt";
import ar from "#translations/public/companies.ar";
import pl from "#translations/public/companies.pl";
import cs from "#translations/public/companies.cs";
import de from "#translations/public/companies.de";

// The Find companies page and the public company page of an employer (FR-K5). The names of countries and industries are
// given in the page's language by the page; in Lithuanian, Polish, Czech and German a country stands alone after a label.
export const en = {
  find: {
    title: "Find companies",
    lead: "Recruitment and staffing companies on a paid partner plan find employers that need workers: employers with a public company page and open job orders, by destination country, industry, occupation and number of workers.",
    findEmployers: "Find employers",
    findEmployersFor: (name: string) => `Find employers for <name>${name}</name>`,
    partnersOnly: "Find Employers is for recruitment and staffing companies listed in the partner directories.",
    signInOrRegister: "Sign in with your recruitment or staffing company to find employers, or register your company.",
    signUpAsPartner: "Sign up as a recruitment or staffing company",
    whatTheSearchShows: "What the search shows",
    searchShows:
      "Employers that publish a company page, with their public vacancies, and the open job orders that fit the countries a company serves and the occupations it lists. Destination and industry filters come with every paid partner plan; occupation, number of workers and saved searches with Professional and Enterprise.",
    ordering: "Results are ordered by the latest activity of each employer, newest first. No employer pays to appear higher.",
    notNamedHeading: "Employers that are not named",
    notNamed: (label: string) =>
      `An employer may publish a job order without its name. The job order is then listed on its own as “${label}”, with the industry and the destination, and never next to the employer’s company page.`,
    contactOnlyByResponse: "Companies contact employers only by responding to a job order, never by email or phone from the search.",
  },
  page: {
    editPage: "Edit page",
    reportCompany: "Report company",
    notAvailableTitle: "Page not available",
    notAvailable: "This company page is not available",
    basedInLabel: "Based in",
    basedIn: (country: string) => `Based in ${country}`,
    industry: "Industry",
    website: "Website",
    aboutTheCompany: "About the company",
    openVacancies: "Open vacancies",
    noOpenVacancies: "No open vacancies right now",
    checkBackSoon: "Check back soon.",
    newestVacancies: (shown: number, total: number) => `The ${formatCount(shown, "en")} newest of ${formatCount(total, "en")} open vacancies.`,
    place: (city: string, country: string) => `${city}, ${country}`,
    posted: (date: string) => `Posted <date>${date}</date>`,
    jobOrders: "Job orders",
    jobOrdersForPartner:
      "Workforce requirements this company published for recruitment and staffing companies. Open one to see whether your company can respond.",
    jobOrdersForVisitor:
      "Workforce requirements this company published for recruitment and staffing companies, who see the details when signed in.",
    newestJobOrders: (shown: number, total: number) => `The ${formatCount(shown, "en")} newest of ${formatCount(total, "en")} job orders.`,
    jobOrderLine: (count: number, date: string) =>
      `<count>${formatCount(count, "en")}</count> ${plural("en", count, { one: "worker", other: "workers" })} · Published <date>${date}</date>`,
  },
};

export const companyMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./companies.lt"),
  ar: () => import("./companies.ar"),
  pl: () => import("./companies.pl"),
  cs: () => import("./companies.cs"),
  de: () => import("./companies.de"),
});
