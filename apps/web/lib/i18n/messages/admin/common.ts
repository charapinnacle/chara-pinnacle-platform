import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/common.lt";
import ar from "#translations/admin/common.ar";
import pl from "#translations/admin/common.pl";
import cs from "#translations/admin/common.cs";
import de from "#translations/admin/common.de";

// The frame of the admin console: its navigation, the staff roles, the standing of an account and of a vacancy, the pages
// of a search, the reason every change asks for and the refusals any console action can give.
export const en = {
  pageNotLoaded: "The page could not be loaded",
  administration: "Administration",
  nav: {
    dashboard: "Dashboard",
    users: "Users",
    organizations: "Organisations",
    statistics: "Statistics",
    plans: "Plans and limits",
    settings: "Platform settings",
    retention: "Retention periods",
    directHiringRules: "Direct-hiring rules",
    industries: "Industries",
    occupations: "Occupations",
    legal: "Legal documents",
    audit: "Audit log",
    staff: "Staff",
    mfaReset: "MFA reset",
    reports: "Reports",
    moderation: "Vacancy moderation",
    suspensions: "Suspensions",
    partners: "Partner reviews",
    appeals: "Appeals",
  },
  roles: {
    admin: "Platform Administrator",
    verification_reviewer: "Verification Reviewer",
    trust_safety: "Trust & Safety Administrator",
  },
  accountStatuses: { active: "Active", suspended: "Suspended", deletion_pending: "Deletion pending" },
  jobModeration: { visible: "Visible", hidden: "Hidden", org_suspended: "Hidden with the suspension" },
  search: "Search",
  pages: "Pages",
  previous: "Previous",
  next: "Next",
  page: (page: number) => `Page ${page}`,
  cancel: "Cancel",
  reason: "Reason",
  reasonForChange: "Reason for the change",
  reasonHint: "Required, 10 to 500 characters.",
  reasonAuditHint: "Required, 10 to 500 characters. It is written to the audit log.",
  notAllowed: "You are not allowed to do this.",
  noLongerExists: "This record no longer exists.",
};

export const adminMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./common.lt"),
  ar: () => import("./common.ar"),
  pl: () => import("./common.pl"),
  cs: () => import("./common.cs"),
  de: () => import("./common.de"),
});
