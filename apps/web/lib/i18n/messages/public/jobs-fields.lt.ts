import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-fields";

export default {
  employmentTypes: { full_time: "Visu etatu", part_time: "Ne visu etatu", contract: "Pagal sutartį", temporary: "Laikinas", seasonal: "Sezoninis" },
  salaryPeriods: { hour: "Per valandą", month: "Per mėnesį", year: "Per metus" },
  salaryPeriodsInline: { hour: "per valandą", month: "per mėnesį", year: "per metus" },
  recruitment: { local: "Vietiniai kandidatai", international: "Tarptautiniai kandidatai", both: "Vietiniai ir tarptautiniai kandidatai" },
} satisfies Translation<typeof en>;
