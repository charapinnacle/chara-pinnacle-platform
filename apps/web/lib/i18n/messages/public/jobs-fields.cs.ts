import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-fields";

export default {
  employmentTypes: { full_time: "Plný úvazek", part_time: "Částečný úvazek", contract: "Kontrakt", temporary: "Dočasná práce", seasonal: "Sezónní práce" },
  salaryPeriods: { hour: "Za hodinu", month: "Měsíčně", year: "Ročně" },
  salaryPeriodsInline: { hour: "za hodinu", month: "měsíčně", year: "ročně" },
  recruitment: { local: "Místní uchazeči", international: "Zahraniční uchazeči", both: "Místní i zahraniční uchazeči" },
} satisfies Translation<typeof en>;
