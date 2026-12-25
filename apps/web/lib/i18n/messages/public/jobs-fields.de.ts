import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-fields";

export default {
  employmentTypes: { full_time: "Vollzeit", part_time: "Teilzeit", contract: "Auf Vertragsbasis", temporary: "Befristet", seasonal: "Saisonal" },
  salaryPeriods: { hour: "Pro Stunde", month: "Pro Monat", year: "Pro Jahr" },
  salaryPeriodsInline: { hour: "pro Stunde", month: "pro Monat", year: "pro Jahr" },
  recruitment: { local: "Lokale Bewerber", international: "Internationale Bewerber", both: "Lokale und internationale Bewerber" },
} satisfies Translation<typeof en>;
