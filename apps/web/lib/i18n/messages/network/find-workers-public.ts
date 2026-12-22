import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/find-workers-public.lt";
import ar from "#translations/network/find-workers-public.ar";
import pl from "#translations/network/find-workers-public.pl";
import cs from "#translations/network/find-workers-public.cs";
import de from "#translations/network/find-workers-public.de";

// The public Find Workers page: what the search is, who may use it, what a card shows and how the search stays fair.
export const en = {
  title: "Find workers",
  lead: "Employers, and recruitment and staffing companies, on a paid plan search workers who chose to be found: by occupation, the country they live in, the countries they want to work in, languages, experience and availability.",
  searchHeading: "Search workers",
  findWorkersFor: (name: string) => `Find workers for <name>${name}</name>`,
  workerNote: "Find Workers is for companies. You decide whether companies can find you.",
  inPassport: "Find Workers in your passport",
  otherNote: "Find Workers is for members of employers and of recruitment and staffing companies.",
  visitorNote: "Sign in with your company account to search workers, or see the plans that include Find Workers.",
  seePlans: "See the plans",
  cardHeading: "What a card shows",
  cardShows:
    "Each worker appears as a card: occupation, headline, skills, years of experience, languages, availability, the country they live in, the countries they prefer and where they may work, and, only if the worker allows it, training, employment history and preferred industries.",
  cardNever:
    "A card never shows the worker’s name, photo, email address, phone number or documents, nor the names of past employers. A worker can stop being found at any time.",
  fairHeading: "Searching fairly",
  fairFilters:
    "Filters never use sensitive characteristics such as gender, age, nationality or religion. Searches are limited in number, and cards cannot be exported.",
  fairRules:
    "Where the rules of a worker’s country do not allow direct hiring for your destination, or ask for a licensed partner, the card says so and points to recruitment partners.",
};

export const findWorkersPublicMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./find-workers-public.lt"),
  ar: () => import("./find-workers-public.ar"),
  pl: () => import("./find-workers-public.pl"),
  cs: () => import("./find-workers-public.cs"),
  de: () => import("./find-workers-public.de"),
});
