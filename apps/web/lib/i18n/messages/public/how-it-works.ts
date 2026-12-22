import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/how-it-works.lt";
import ar from "#translations/public/how-it-works.ar";
import pl from "#translations/public/how-it-works.pl";
import cs from "#translations/public/how-it-works.cs";
import de from "#translations/public/how-it-works.de";

const B = BRAND_NAME;

// The How it works page: the steps of each side in full.
export const en = {
  title: `How ${B} works`,
  lead: "One place where workers find vacancies and employers find applicants.",
  forWorkers: "For workers",
  forEmployers: "For employers",
  workerSteps: [
    {
      title: "Create your profile",
      text: "Create an account and fill in your profile: occupation, skills, languages, experience and documents.",
    },
    { title: "Search vacancies", text: "Search open vacancies by country, occupation, industry, salary and more." },
    { title: "Apply", text: "Apply to a vacancy and choose which of your documents the employer may see." },
    { title: "Follow your application", text: "Follow each application on your journey tracker until the employer has decided." },
  ],
  employerSteps: [
    { title: "Register", text: "Register your organisation and invite your team." },
    { title: "Publish", text: "Publish a vacancy with its location, pay and conditions." },
    {
      title: "Review applicants",
      text: "Review the applicants, move them through the stages of your pipeline and shortlist the best.",
    },
    {
      title: "Choose a plan",
      text: "Choose a plan on the billing page of your organisation when you need more vacancies or team members.",
    },
  ],
};

export const howItWorksMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./how-it-works.lt"),
  ar: () => import("./how-it-works.ar"),
  pl: () => import("./how-it-works.pl"),
  cs: () => import("./how-it-works.cs"),
  de: () => import("./how-it-works.de"),
});
