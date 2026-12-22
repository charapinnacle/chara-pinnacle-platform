import { defineMessages, plural } from "@/lib/i18n/messages";

// The status of a vacancy, its moderation, its dates, its salary and the experience it asks for, as the public pages, the
// employer's pages and the console show them.
export const en = {
  status: { draft: "Draft", open: "Open", paused: "Paused", closed: "Closed", filled: "Filled" },
  moderation: { visible: "Visible", hidden: "Hidden", org_suspended: "Hidden with the suspension" },
  hiddenByModeration: "Hidden by moderation",
  hiddenNotPublic: "Hidden - not public",
  notPublic: (status: string) => `${status} - not public`,
  created: (date: string) => `Created ${date}`,
  statusChanged: (date: string) => `Status changed ${date}`,
  salaryRange: (from: string, to: string) => `${from} to ${to}`,
  salaryWithPeriod: (amount: string, period: string) => `${amount}, ${period}`,
  salaryFrom: (amount: string, period: string) => `From ${amount}, ${period}`,
  salaryUpTo: (amount: string, period: string) => `Up to ${amount}, ${period}`,
  noExperienceRequired: "No experience required",
  atLeastExperience: (years: number) => `At least ${years} ${plural("en", years, { one: "year", other: "years" })} of experience`,
};

export const jobPresentationMessages = await defineMessages(en, {
  lt: () => import("./jobs-presentation.lt"),
  ar: () => import("./jobs-presentation.ar"),
  pl: () => import("./jobs-presentation.pl"),
  cs: () => import("./jobs-presentation.cs"),
  de: () => import("./jobs-presentation.de"),
});
