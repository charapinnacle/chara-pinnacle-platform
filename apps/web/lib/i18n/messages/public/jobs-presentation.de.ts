import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-presentation";

export default {
  status: { draft: "Entwurf", open: "Offen", paused: "Pausiert", closed: "Geschlossen", filled: "Besetzt" },
  moderation: { visible: "Sichtbar", hidden: "Ausgeblendet", org_suspended: "Ausgeblendet wegen Sperrung" },
  hiddenByModeration: "Durch Moderation ausgeblendet",
  hiddenNotPublic: "Ausgeblendet - nicht öffentlich",
  notPublic: (status: string) => `${status} - nicht öffentlich`,
  created: (date: string) => `Erstellt am ${date}`,
  statusChanged: (date: string) => `Status geändert am ${date}`,
  salaryRange: (from: string, to: string) => `${from} bis ${to}`,
  salaryWithPeriod: (amount: string, period: string) => `${amount}, ${period}`,
  salaryFrom: (amount: string, period: string) => `Ab ${amount}, ${period}`,
  salaryUpTo: (amount: string, period: string) => `Bis ${amount}, ${period}`,
  noExperienceRequired: "Keine Berufserfahrung erforderlich",
  atLeastExperience: (years: number) => `Mindestens ${years} ${plural("de", years, { one: "Jahr", other: "Jahre" })} Berufserfahrung`,
} satisfies Translation<typeof en>;
