import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/seo.lt";
import ar from "#translations/public/seo.ar";
import pl from "#translations/public/seo.pl";
import cs from "#translations/public/seo.cs";
import de from "#translations/public/seo.de";

const B = BRAND_NAME;

// The titles and descriptions that lib/seo/metadata.ts builds for the pages that have no fixed text in static-pages.ts.
// In Lithuanian, Polish, Czech and German a country, a company and a document title stand alone after a label or a dash;
// English gets the countries in their sentence form ("the Philippines") from the caller. A partner's kind in a sentence is
// written here, as English writes it in lower case and German keeps the capital.
export const en = {
  legalIndexDescription: `The current version of every ${B} legal document, the terms, the privacy policy and the rules, with the date it was published.`,
  legalPageDescription: (title: string, version: number, date: string) => `Read the ${title} of ${B}: version ${version}, published ${date}.`,
  recruitmentDirectory: {
    title: "Find recruitment partners",
    description: `Search recruitment companies on ${B} by destination, occupation, source country, industry, language and recruitment type.`,
  },
  staffingDirectory: {
    title: "Find staffing partners",
    description: `Search staffing companies on ${B} by market served, occupation, operating country, industry, staffing type and workforce size.`,
  },
  forPartners: {
    title: "For recruitment and staffing companies",
    description: `How recruitment and staffing companies list themselves on ${B}, where employers look for partners.`,
  },
  jobOrdersDescription: `How employers publish workforce requirements on ${B} as job orders for recruitment and staffing companies, and who sees them.`,
  findCompaniesDescription: `How recruitment and staffing companies on ${B} find employers with a public company page and open job orders.`,
  findWorkersDescription: `How employers and recruitment and staffing companies on ${B} find workers who chose to be found, without names or contact details.`,
  requestWorkersDescription: `How employers on ${B} ask staffing partners for workers: occupation, number, place and start, in one request.`,
  rankingDescription: `The parameters that decide the order of the recruitment and staffing partners in the searches of ${B}, and what never does.`,
  corridorsDescription: `Where the recruitment and staffing partners on ${B} source workers from and the countries they serve, with the workers available as ranges.`,
  corridor: {
    title: (source: string, destination: string) => `${source} to ${destination} workforce corridor`,
    description: (source: string, destination: string) =>
      `Recruitment and staffing partners on ${B} that source workers from ${source} for employers in ${destination}.`,
  },
  jobSearchDescription: (heading: string) =>
    `${heading}: the open vacancies from employers on ${B}, newest first, with the employer, the place and the salary.`,
  network: {
    title: (destination: string) => `Workforce network for ${destination}`,
    description: (destination: string) =>
      `The recruitment and staffing partners on ${B} that serve employers in ${destination}, by industry, occupation and country.`,
  },
  listSeparator: ", ",
  partner: {
    kinds: {
      recruitment_company: "recruitment company",
      staffing_company: "staffing company",
    },
    title: (name: string, kind: string, country: string) => `${name} - ${kind} in ${country}`,
    summary: (name: string, kind: string, basedIn: string) => `${name}, ${kind} based in ${basedIn}.`,
    summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
      `${name}, ${kind} based in ${basedIn}, sources workers from ${sources}.`,
    summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name}, ${kind} based in ${basedIn} for employers in ${served}.`,
    summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
      `${name}, ${kind} based in ${basedIn}, sources workers from ${sources} for employers in ${served}.`,
  },
  company: {
    title: (name: string, country: string) => `${name} - Company in ${country}`,
    titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry} company in ${country}`,
    description: (name: string, country: string) => `Open vacancies at ${name}, company based in ${country}.`,
    descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
      `Open vacancies at ${name}, ${industryLower} company based in ${country}.`,
  },
};

export const seoMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./seo.lt"),
  ar: () => import("./seo.ar"),
  pl: () => import("./seo.pl"),
  cs: () => import("./seo.cs"),
  de: () => import("./seo.de"),
});
