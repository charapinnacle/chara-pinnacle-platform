import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/home.lt";
import ar from "#translations/public/home.ar";
import pl from "#translations/public/home.pl";
import cs from "#translations/public/home.cs";
import de from "#translations/public/home.de";

const B = BRAND_NAME;

// The home page: the hero, the CHARA Passport, the live figures and the closing call. The passport facts say only what the
// code enforces: one profile (FR-B1), documents private and shared per application (FR-B3, FR-D1), the access log (FR-B5;
// repeated openings within seconds share one entry, so it does not say "every"), and that workers never pay (FR-G6).
export const en = {
  heading: "The Global Workforce Network",
  lead: "Connect with the people and companies that can build your workforce.",
  passport: {
    eyebrow: "CHARA Passport",
    title: "One professional profile. Multiple opportunities.",
    factsLabel: "What your CHARA Passport gives you",
    facts: [
      { title: "One profile for every application", text: "Describe your work once, then apply to any open vacancy without retyping it." },
      {
        title: "You decide who sees your documents",
        text: "Documents are private by default and shared only with the employer of an application you send.",
      },
      { title: "You see who opened them", text: "Your access log shows which organisation opened which document, and when." },
      { title: "Workers never pay", text: "Creating a profile, searching and applying are free." },
    ],
  },
  statistics: {
    heading: "Global Workforce Network",
    workers: "Workers",
    employers: "Employers",
    activeJobs: "Active jobs",
    countries: "Countries",
  },
  closing: {
    title: "Your Workforce. Your Network. One Platform.",
    join: `Join ${B}`,
    startHiring: "Start hiring",
  },
};

export const homeMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./home.lt"),
  ar: () => import("./home.ar"),
  pl: () => import("./home.pl"),
  cs: () => import("./home.cs"),
  de: () => import("./home.de"),
});
