import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/static-pages.lt";
import ar from "#translations/public/static-pages.ar";
import pl from "#translations/public/static-pages.pl";
import cs from "#translations/public/static-pages.cs";
import de from "#translations/public/static-pages.de";

const B = BRAND_NAME;

// The title and the description of the nine static public pages; descriptions are 50 to 160 characters (FR-H5 AC1).
export const en = {
  home: { title: `${B} — The Global Workforce Network`, description: `${B} brings workers and employers together: one profile, open vacancies and every application followed to the decision.` },
  jobs: { title: `Find jobs — ${B}`, description: `Search open vacancies from employers on ${B} by country, occupation, industry, salary, accommodation and visa support.` },
  pricing: { title: `Pricing — ${B}`, description: `${B} is free for workers. See the subscription plans and prices for employers who publish vacancies and review applicants.` },
  howItWorks: { title: `How ${B} works`, description: `How workers and employers use ${B}, step by step: from the profile and the search to the application and the decision.` },
  employers: { title: `For employers — ${B}`, description: `Hire on ${B}: publish a vacancy, review every applicant in one pipeline and keep each candidate informed at every stage.` },
  trustSafety: { title: `Trust & Safety — ${B}`, description: `How ${B} treats vacancies, documents and complaints: private documents, moderated vacancies and public rules for everyone.` },
  about: { title: `About — ${B}`, description: `What ${B} is, what it does for workers and employers, and where to find the company that operates the platform.` },
  contact: { title: `Contact — ${B}`, description: `How to reach ${B}, its privacy contact and its data-protection contact, and where to send a complaint about a vacancy.` },
  imprint: { title: `Imprint — ${B}`, description: `The legal details of the company that operates ${B}: its name, address, registration and contact details.` },
};

export const staticPageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./static-pages.lt"),
  ar: () => import("./static-pages.ar"),
  pl: () => import("./static-pages.pl"),
  cs: () => import("./static-pages.cs"),
  de: () => import("./static-pages.de"),
});
