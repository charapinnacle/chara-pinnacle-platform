import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-presentation";

export default {
  status: { draft: "Juodraštis", open: "Aktyvus", paused: "Pristabdytas", closed: "Uždarytas", filled: "Užimtas" },
  moderation: { visible: "Matomas", hidden: "Paslėptas", org_suspended: "Paslėptas dėl sustabdymo" },
  hiddenByModeration: "Paslėptas dėl moderavimo",
  hiddenNotPublic: "Paslėptas - neviešas",
  notPublic: (status: string) => `${status} - neviešas`,
  created: (date: string) => `Sukurtas ${date}`,
  statusChanged: (date: string) => `Būsena pakeista ${date}`,
  salaryRange: (from: string, to: string) => `${from}–${to}`,
  salaryWithPeriod: (amount: string, period: string) => `${amount}, ${period}`,
  salaryFrom: (amount: string, period: string) => `Nuo ${amount}, ${period}`,
  salaryUpTo: (amount: string, period: string) => `Iki ${amount}, ${period}`,
  noExperienceRequired: "Patirtis nereikalinga",
  atLeastExperience: (years: number) => `Ne mažiau kaip ${years} metų patirtis`,
} satisfies Translation<typeof en>;
