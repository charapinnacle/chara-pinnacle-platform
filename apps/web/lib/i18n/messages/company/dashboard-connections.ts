import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/company/dashboard-connections.lt";
import ar from "#translations/company/dashboard-connections.ar";
import pl from "#translations/company/dashboard-connections.pl";
import cs from "#translations/company/dashboard-connections.cs";
import de from "#translations/company/dashboard-connections.de";

// The connection blocks of the employer and partner dashboards: the matching workers of Find Workers, the unread
// messages, and the employer's inquiries and workforce requests.
export const en = {
  matching: {
    fewerThan: {
      employer: (count: number) => `Fewer than ${formatCount(count, "en")} workers match your requirements.`,
      partner: (count: number) => `Fewer than ${formatCount(count, "en")} workers match the occupations and countries you serve.`,
    },
    none: {
      employer: "No visible worker matches your open requirements and vacancies yet. Search Find Workers with other filters.",
      partner: "No visible worker matches the occupations and countries you serve yet. Search Find Workers with other filters.",
    },
    count: {
      employer: (count: number) =>
        plural("en", count, {
          one: `${formatCount(count, "en")} worker who chose to be visible matches your requirements.`,
          other: `${formatCount(count, "en")} workers who chose to be visible match your requirements.`,
        }),
      partner: (count: number) =>
        plural("en", count, {
          one: `${formatCount(count, "en")} worker who chose to be visible matches the occupations and countries you serve.`,
          other: `${formatCount(count, "en")} workers who chose to be visible match the occupations and countries you serve.`,
        }),
    },
  },
  unavailable: {
    feature_not_in_plan: "Find Workers is included in paid plans.",
    not_listed: "Find Workers opens once your company is approved and listed.",
    profile_hidden: "Find Workers is closed while your profile is hidden by our team.",
    organization_suspended: "Find Workers is closed while your organisation is suspended.",
  },
  matchingWorkers: "Matching workers",
  upgradeYourPlan: "Upgrade your plan",
  askOwnerToUpgrade: "Ask an owner or admin of your company to upgrade.",
  visibleWorkersWhoMatch: "Visible workers who match",
  findWorkers: "Find workers",
  unreadMessages: "Unread messages",
  ownersReadAfterCheck: "Owners and admins read the messages of the company after the two-step check.",
  noUnread: "No unread messages. Conversations start from applications, invitations, responses and inquiries.",
  openMessages: "Open your messages",
  readUnreadOne: "Read the unread message",
  readUnreadMany: "Read the unread messages",
  inquiriesAndRequests: "Inquiries and workforce requests",
  sendInquiry: "Send an inquiry or request workforce from a partner's profile.",
  findPartners: "Find partners",
  waitingForPartner: "Waiting for the partner's answer",
  answeredByPartner: "Answered by the partner",
  readPartnersAnswers: "Read the partners' answers",
  seeConversations: "See your conversations",
};

export const dashboardConnectionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./dashboard-connections.lt"),
  ar: () => import("./dashboard-connections.ar"),
  pl: () => import("./dashboard-connections.pl"),
  cs: () => import("./dashboard-connections.cs"),
  de: () => import("./dashboard-connections.de"),
});
