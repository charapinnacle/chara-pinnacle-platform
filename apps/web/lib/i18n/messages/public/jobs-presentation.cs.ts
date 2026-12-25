import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-presentation";

export default {
  status: { draft: "Koncept", open: "Otevřená", paused: "Pozastavená", closed: "Uzavřená", filled: "Obsazená" },
  moderation: { visible: "Viditelná", hidden: "Skrytá", org_suspended: "Skrytá kvůli pozastavení" },
  hiddenByModeration: "Skrytá moderováním",
  hiddenNotPublic: "Skrytá - neveřejná",
  notPublic: (status: string) => `${status} - neveřejná`,
  created: (date: string) => `Vytvořeno ${date}`,
  statusChanged: (date: string) => `Stav změněn ${date}`,
  salaryRange: (from: string, to: string) => `${from}–${to}`,
  salaryWithPeriod: (amount: string, period: string) => `${amount}, ${period}`,
  salaryFrom: (amount: string, period: string) => `Od ${amount}, ${period}`,
  salaryUpTo: (amount: string, period: string) => `Do ${amount}, ${period}`,
  noExperienceRequired: "Praxe není požadována",
  atLeastExperience: (years: number) =>
    `Praxe alespoň ${years} ${plural("cs", years, { one: "rok", few: "roky", many: "roku", other: "let" })}`,
} satisfies Translation<typeof en>;
