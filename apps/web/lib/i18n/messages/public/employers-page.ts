import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/public/employers-page.lt";
import ar from "#translations/public/employers-page.ar";
import pl from "#translations/public/employers-page.pl";
import cs from "#translations/public/employers-page.cs";
import de from "#translations/public/employers-page.de";

// The For employers page. The facts say only what the code enforces: invitations by role within the team size of the plan
// (FR-A5, FR-G1), two-step verification for owners and administrators before applicants, the team, the company profile and
// billing (FR-A4; vacancy pages are not gated, FR-A4 AC3), documents opened through time-limited links and logged for the
// candidate (FR-B5), and reports (FR-F4) with moderation that needs a written statement of reasons (FR-C7). The access log
// merges openings within seconds, so nothing here says "every opening".
export const en = {
  eyebrow: "For employers",
  heading: "Hire from the Global Workforce Network.",
  lead: "Publish a vacancy, review every applicant in one pipeline and keep candidates informed at each stage.",
  seePricing: "See pricing",
  stepsEyebrow: "How hiring works",
  stepsTitle: "From vacancy to hire in three steps.",
  steps: [
    {
      title: "Publish a vacancy",
      text: "Set the location, pay, conditions, accommodation and visa support, and say whether local or international candidates are welcome.",
    },
    {
      title: "Review applicants in one pipeline",
      text: "Move each applicant through the stages, add notes for your team and shortlist where your plan includes it.",
    },
    { title: "Hire and keep everyone informed", text: "The candidate follows every stage of the application on their own dashboard." },
  ],
  factsEyebrow: "What you get",
  factsTitle: "Built for teams that hire together.",
  factsLabel: "What your organisation gets",
  facts: [
    { title: "Your team, with roles", text: "Invite colleagues as administrators or members, up to the team size of your plan." },
    {
      title: "Two-step verification",
      text: "Owners and administrators confirm a second step before they open applicants, the team, the company profile or billing.",
    },
    {
      title: "Documents opened safely",
      text: "Candidate documents open through time-limited links, and the candidate sees which organisation opened them.",
    },
    { title: "Reporting and moderation", text: "Anyone can report a vacancy, and the Trust & Safety team can hide it with a written reason." },
  ],
  pricing: "Pricing",
  perExcludingVat: (per: string) => `${per}, excluding VAT`,
  planName: (name: string) => `${name} plan.`,
  freeTrial: (days: number) => `${days} ${plural("en", days, { one: "day", other: "days" })} free trial.`,
  higherPlans: "Higher plans are on the pricing page.",
  plansOnPricingPage: "The plans and their prices are on the pricing page.",
  seeAllPlans: "See all plans",
  readyToHire: "Ready to hire?",
};

export const employersPageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./employers-page.lt"),
  ar: () => import("./employers-page.ar"),
  pl: () => import("./employers-page.pl"),
  cs: () => import("./employers-page.cs"),
  de: () => import("./employers-page.de"),
});
