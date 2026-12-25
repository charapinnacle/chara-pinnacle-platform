import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-labels";

export default {
  status: { draft: "Entwurf", open: "Offen", paused: "Pausiert", closed: "Geschlossen", filled: "Besetzt" },
  statusNotices: {
    draft: "Entwurf - für Partner nicht sichtbar",
    open: "Offen - Partner können Angebote abgeben",
    paused: "Pausiert - Partner können keine Angebote abgeben",
    closed: "Geschlossen - endgültig",
    filled: "Besetzt - endgültig",
  },
  closeReasons: {
    filled: (date: string) => `Am <time>${date}</time> als besetzt markiert.`,
    cancelled: (date: string) => `Am <time>${date}</time> von Ihrem Unternehmen geschlossen.`,
    expired: (date: string) => `Am <time>${date}</time> automatisch nach Ablauf des Enddatums geschlossen.`,
  },
  partnerNeeds: {
    none: "Nein, wir brauchen keine Partner",
    recruitment: "Ja, Personalvermittler",
    staffing: "Ja, Zeitarbeitsunternehmen",
    both: "Ja, Personalvermittler und Zeitarbeitsunternehmen",
  },
  workers: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Arbeitskraft", other: "Arbeitskräfte" })}`,
  months: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Monat", other: "Monate" })}`,
  years: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Jahr", other: "Jahre" })}`,
} satisfies Translation<typeof en>;
