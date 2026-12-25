import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/dashboard.lt";
import ar from "#translations/company/dashboard.ar";
import pl from "#translations/company/dashboard.pl";
import cs from "#translations/company/dashboard.cs";
import de from "#translations/company/dashboard.de";

// What every dashboard shares: the title, the plan card and its alerts, the table of stages and the figure cards. A
// <date></date> tag stands for the date element the page puts there.
export const en = {
  title: "Dashboard",
  status: "Status: ",
  planStatus: { trialing: "Trial", active: "Active", past_due: "Past due", free: "Free plan" },
  daysLeft: (days: number) => plural("en", days, { one: `${days} day left`, other: `${days} days left` }),
  plan: "Plan",
  trialEnds: (daysLeft: string) => `Trial ends <date></date> (${daysLeft})`,
  nextBillingDate: "Next billing date <date></date>",
  choosePlan: "Choose a plan",
  manageBilling: "Manage billing",
  askOwnerToChoosePlan: "Contact an owner or admin of your company to choose a plan.",
  trialEndsOn: (daysLeft: string) => `Your free trial ends on <date></date> (${daysLeft}).`,
  choosePlanToKeepVacancies: "Choose a plan to keep your vacancies open",
  subscriptionEnded:
    "Your subscription has ended. You are on the free plan: vacancies above its limit are paused and applicant changes are disabled.",
  stage: "Stage",
  total: "Total",
  viewAll: "View all",
  enterYourCode: "Enter your code",
  completeTwoStepCheck: "Complete the two-step check",
};

export const dashboardMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./dashboard.lt"),
  ar: () => import("./dashboard.ar"),
  pl: () => import("./dashboard.pl"),
  cs: () => import("./dashboard.cs"),
  de: () => import("./dashboard.de"),
});
