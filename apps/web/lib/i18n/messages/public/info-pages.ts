import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/info-pages.lt";
import ar from "#translations/public/info-pages.ar";
import pl from "#translations/public/info-pages.pl";
import cs from "#translations/public/info-pages.cs";
import de from "#translations/public/info-pages.de";

const B = BRAND_NAME;

// The About, Contact, Imprint and Trust & Safety pages. A link to a legal document is named by its title from
// navigationMessages().documents, passed in as document.
export const en = {
  about: {
    title: `About ${B}`,
    lead: "Building the Global Workforce Network",
    whoConnectsHeading: `Who ${B} connects`,
    whoConnects: `${B} connects workers and employers. The platform lets them discover one another, create structured profiles, find opportunities and build professional connections. Recruitment companies and staffing companies follow in a later phase.`,
    howWeWorkHeading: "How we work",
    howWeWork: "Privacy is the default, vacancies are listed by the same rules for everyone, and the rules of the platform are public.",
    whoIsBehindHeading: `Who is behind ${B}`,
    whoIsBehind: `The details of the company that operates ${B} are on the <imprint>Imprint</imprint> page. To reach us, see <contact>Contact</contact>.`,
  },
  contact: {
    title: "Contact",
    lead: "Write to us, or to the contacts for questions about your data.",
    detailsHeading: "Contact details",
    complaintsHeading: "Complaints",
    complain:
      "To complain about a vacancy, an account, a payment or a decision, <link>make a complaint</link> from your account and attach your evidence. Without an account, write to the address above.",
    process: (document: string) => `How we handle complaints is set out in the <link>${document}</link>.`,
  },
  imprint: {
    title: "Imprint",
    lead: "Information about the company that operates this website.",
    legalEntity: "Legal entity",
  },
  trustSafety: {
    title: "Trust & Safety",
    lead: `What you can rely on when you use ${B}, as a worker or as an employer.`,
    payingHeading: "Paying does not buy trust",
    paying:
      "Paying for a plan does not make an organisation verified and does not move its vacancies up in search results. Every open vacancy is listed by the same rules, whatever plan its employer has.",
    documentsHeading: "Your documents stay private",
    documents: `The documents you upload are private by default. An employer sees a document only when you share it with your application, and withdrawing the application ends the sharing. ${B} staff cannot open your documents.`,
    moderatedHeading: "Vacancies are moderated",
    moderated: "A vacancy that breaks our rules can be hidden from the public pages. The employer is told why and can appeal.",
    reportingHeading: "Reporting",
    reporting: `If a vacancy, a company or a page on ${B} is illegal, misleading or breaks our rules, tell us. You do not need an account, and every report gets a reference number.`,
    reportJob: "Report job",
    reportCompany: "Report company",
    reportProfile: "Report profile",
    reportContent: "Report content",
    myReports: "If you have an account, <link>My reports</link> shows what happened to yours.",
    rulesHeading: "Rules and complaints",
    rules: "The rules that apply to everyone, and the way to raise a complaint, are written down.",
    makeComplaint: "Make a complaint",
  },
};

export const infoPagesMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./info-pages.lt"),
  ar: () => import("./info-pages.ar"),
  pl: () => import("./info-pages.pl"),
  cs: () => import("./info-pages.cs"),
  de: () => import("./info-pages.de"),
});
