import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-fields";

export default {
  employmentTypes: { full_time: "Pełny etat", part_time: "Część etatu", contract: "Kontrakt", temporary: "Praca tymczasowa", seasonal: "Praca sezonowa" },
  salaryPeriods: { hour: "Za godzinę", month: "Miesięcznie", year: "Rocznie" },
  salaryPeriodsInline: { hour: "za godzinę", month: "miesięcznie", year: "rocznie" },
  recruitment: { local: "Kandydaci lokalni", international: "Kandydaci zagraniczni", both: "Kandydaci lokalni i zagraniczni" },
} satisfies Translation<typeof en>;
