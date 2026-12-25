import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/partner-network.lt";
import ar from "#translations/public/partner-network.ar";
import pl from "#translations/public/partner-network.pl";
import cs from "#translations/public/partner-network.cs";
import de from "#translations/public/partner-network.de";

// What the home, How it works, For partners and For employers pages say about the partner network while release 2a is on
// (FR-L5): plain statements of what the release delivers, until the owner approves texts of their own. No text holds a
// number (AC8): a figure on these pages comes only from the database (public.v_platform_counts, billing.plans). The names
// of the two directories are navigationMessages().links.recruitmentPartners and staffingPartners.
export const en = {
  eyebrow: "Partner network",
  heading: "For recruitment and staffing companies",
  forPartnersLink: "How it works for partners",
  forPartnersLead: "List your company in the partner directories, where employers look for recruitment and staffing partners.",
  howItWorks: "How it works",
  getStarted: "Get started",
  recruitmentHeading: "Recruitment companies",
  recruitmentText: "List your company where employers look for recruitment partners, by country, occupation and industry.",
  staffingHeading: "Staffing companies",
  staffingText: "Show the workers you can supply, and where, so employers find you when they need staff.",
  employersHeading: "Find recruitment and staffing partners.",
  employersText:
    "Search the directories of recruitment companies and staffing companies by country, occupation, industry and language. Results are ordered by the filters they match; no company pays to rank higher.",
  directories: (recruitment: string, staffing: string) =>
    `Employers find listed companies in the partner directories: <recruitment>${recruitment}</recruitment> and <staffing>${staffing}</staffing>.`,
  laterPhase: "Workforce requirements and job orders come in a later phase.",
  jobOrders: "Employers publish workforce requirements, and listed companies find them as <link>job orders</link>.",
  recruitmentSignUp: "Sign up as a recruitment company",
  staffingSignUp: "Sign up as a staffing company",
  recruitmentBrowse: "See recruitment companies",
  staffingBrowse: "See staffing companies",
  steps: [
    { title: "Register", text: "Create a company account as a recruitment company or a staffing company." },
    {
      title: "Describe your company",
      text: "Add your company details, the countries you serve and the occupations and industries you work in.",
    },
    {
      title: "Get listed",
      text: "After a review of your company details, your profile appears in the partner directories that employers search.",
    },
  ],
};

export const partnerNetworkMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partner-network.lt"),
  ar: () => import("./partner-network.ar"),
  pl: () => import("./partner-network.pl"),
  cs: () => import("./partner-network.cs"),
  de: () => import("./partner-network.de"),
});
