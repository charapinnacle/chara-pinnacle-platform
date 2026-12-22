import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-presentation";

export default {
  status: { draft: "Wersja robocza", open: "Otwarta", paused: "Wstrzymana", closed: "Zamknięta", filled: "Obsadzona" },
  moderation: { visible: "Widoczna", hidden: "Ukryta", org_suspended: "Ukryta z powodu zawieszenia" },
  hiddenByModeration: "Ukryta przez moderację",
  hiddenNotPublic: "Ukryta - niepubliczna",
  notPublic: (status: string) => `${status} - niepubliczna`,
  created: (date: string) => `Utworzona ${date}`,
  statusChanged: (date: string) => `Status zmieniony ${date}`,
  salaryRange: (from: string, to: string) => `${from}–${to}`,
  salaryWithPeriod: (amount: string, period: string) => `${amount}, ${period}`,
  salaryFrom: (amount: string, period: string) => `Od ${amount}, ${period}`,
  salaryUpTo: (amount: string, period: string) => `Do ${amount}, ${period}`,
  noExperienceRequired: "Doświadczenie niewymagane",
  atLeastExperience: (years: number) =>
    `Co najmniej ${years} ${plural("pl", years, { one: "rok", few: "lata", many: "lat", other: "roku" })} doświadczenia`,
} satisfies Translation<typeof en>;
