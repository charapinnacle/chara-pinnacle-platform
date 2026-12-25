import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/jobs-vacancy.lt";
import ar from "#translations/company/jobs-vacancy.ar";
import pl from "#translations/company/jobs-vacancy.pl";
import cs from "#translations/company/jobs-vacancy.cs";
import de from "#translations/company/jobs-vacancy.de";

// The page of a vacancy as candidates see it, on the public page and in the employer's preview: its details, the employer
// card and the apply and save actions.
export const en = {
  occupation: "Occupation",
  industry: "Industry",
  location: "Location",
  employmentType: "Employment type",
  experience: "Experience",
  salary: "Salary",
  notStated: "Not stated",
  accommodation: "Accommodation",
  visaSupport: "Visa support",
  recruitment: "Recruitment",
  published: "Published",
  yes: "Yes",
  no: "No",
  description: "Description",
  basedIn: (country: string) => `Based in ${country}`,
  industryOf: (industry: string) => `Industry: ${industry}`,
  previewNote: "Apply now and Save job work once the vacancy is published.",
  appliedOn: (date: string, stage: string) => `You applied on ${date}, stage ${stage}`,
  viewApplication: "View your application",
  withdrew: "You withdrew your application",
  applyAgain: "Apply again",
  onlyCandidates: "Only candidates can apply for vacancies or save them.",
  visitorNote: "You log in as a candidate to apply or save, and come back to this vacancy.",
};

export const vacancyMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-vacancy.lt"),
  ar: () => import("./jobs-vacancy.ar"),
  pl: () => import("./jobs-vacancy.pl"),
  cs: () => import("./jobs-vacancy.cs"),
  de: () => import("./jobs-vacancy.de"),
});
