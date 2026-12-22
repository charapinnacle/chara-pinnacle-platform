import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/job-orders-info.lt";
import ar from "#translations/network/job-orders-info.ar";
import pl from "#translations/network/job-orders-info.pl";
import cs from "#translations/network/job-orders-info.cs";
import de from "#translations/network/job-orders-info.de";

// The public page about job orders: what they are, who sees them, and the way in for each visitor. jobOrdersFor holds an
// empty <name></name> where the page puts the company's name; employerName takes the label of an unnamed employer and
// emailText the name of the notification setting.
export const en = {
  title: "Job orders",
  lead: "Employers publish their workforce requirements as job orders, such as “Germany, 100 welders”, for recruitment and staffing companies that can supply the workers.",
  findHeading: "Find job orders",
  jobOrdersFor: "Job orders for <name></name>",
  employerPublishes: "Your company publishes job orders from its <link>workforce requirements</link>: choose the job order marketplace when you publish one.",
  forListed: "Job orders are for recruitment and staffing companies listed in the partner directories.",
  signInToSee: "Sign in with your recruitment or staffing company to see the job orders, or register your company.",
  signUpRecruitment: "Sign up as a recruitment company",
  signUpStaffing: "Sign up as a staffing company",
  whoSeesHeading: "Who sees a job order",
  whoSees:
    "Companies listed in the partner directories see every open job order. Those on a paid partner plan that serve its destination and list one of its occupations see it in full; the others see its title, destination and number of workers, with what to add to their profile.",
  newestFirst: "Job orders are newest first. No company pays to see a job order earlier or higher in the list.",
  nameHeading: "The employer’s name",
  employerName: (notNamed: string) =>
    `The employer chooses whether its name is shown. Otherwise the job order says “${notNamed}”, with the industry and the destination, until the employer invites a company or shortlists its response.`,
  emailHeading: "New job orders by email",
  emailText: (setting: string) =>
    `Owners and administrators of a listed company can switch on “${setting}” in their notification settings: one email for each new job order their company sees in full, up to a daily limit.`,
};

export const jobOrdersInfoMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./job-orders-info.lt"),
  ar: () => import("./job-orders-info.ar"),
  pl: () => import("./job-orders-info.pl"),
  cs: () => import("./job-orders-info.cs"),
  de: () => import("./job-orders-info.de"),
});
