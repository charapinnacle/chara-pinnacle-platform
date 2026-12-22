import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/insights-analytics.lt";
import ar from "#translations/company/insights-analytics.ar";
import pl from "#translations/company/insights-analytics.pl";
import cs from "#translations/company/insights-analytics.cs";
import de from "#translations/company/insights-analytics.de";

// The analytics of an organisation: the page, its periods and metrics, the plan notices and the refusals of the CSV export.
export const en = {
  title: "Analytics",
  description: {
    employer: "How your company works with partners on the network: counts only, never which partner acted.",
    partner: "How your company does on the partner network: counts only, never who viewed your profile or acted.",
  },
  periodLabel: "Period",
  periods: { "7d": "Last 7 days", "30d": "Last 30 days", "90d": "Last 90 days", "12m": "Last 12 months" },
  metrics: {
    partner: {
      profile_views: "Profile views",
      inquiries: "Inquiries received",
      invitations: "Invitations received",
      responses: "Responses sent",
      selections: "Times selected",
      submissions: "Candidates submitted",
      hires: "Hires",
    },
    employer: {
      profile_views: "Profile views",
      inquiries: "Inquiries sent",
      invitations: "Invitations sent",
      responses: "Responses received",
      selections: "Partners selected",
      submissions: "Candidates received",
      hires: "Hires",
    },
  },
  fewerThan: (threshold: number) => `fewer than ${threshold}`,
  comparePlans: "Compare plans",
  notInPlan: {
    title: "Your plan does not include analytics",
    partner: "The paid plans count profile views, invitations and responses.",
    employer: "The paid plans count the invitations you send, the responses you receive and the candidates partners submit.",
    ownerCanChange: "An owner or admin of your company can change the plan.",
  },
  noActivity: {
    title: "No activity yet",
    partner: "Figures appear the day after employers or partners interact with your profile.",
    employer: "Figures appear the day after you invite partners or partners respond to your requirements.",
    updateProfile: "Update your profile",
  },
  downloadCsv: "Download CSV",
  breakdownsInProfessional: "Breakdowns by country and occupation are included in Professional.",
  byCountry: {
    title: "By country",
    partner: "The country of the company that viewed your profile or acted with you.",
    employer: "The country of the partner that acted with you.",
    rowHeader: "Country",
  },
  byOccupation: {
    title: "By occupation",
    description: "The occupations of the workforce requirement. A requirement for several occupations counts in each.",
    rowHeader: "Occupation",
  },
  profileViewNote: "A profile view is counted once per company and day. No one sees who viewed your profile.",
  thresholdNote: (threshold: number, fewerThan: string) =>
    `A count below ${threshold} reads “${fewerThan}”, so no company can be recognised from it.`,
  totals: "Totals",
  periodRange: (from: string, to: string) => `${from} to ${to}`,
  metric: "Metric",
  count: "Count",
  nothingToBreakDown: "Nothing to break down in this period.",
  exportRefusals: {
    notFound: "Not found",
    notInPlan: "Your plan does not include the analytics export. Enterprise does.",
  },
};

export const insightsAnalyticsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./insights-analytics.lt"),
  ar: () => import("./insights-analytics.ar"),
  pl: () => import("./insights-analytics.pl"),
  cs: () => import("./insights-analytics.cs"),
  de: () => import("./insights-analytics.de"),
});
