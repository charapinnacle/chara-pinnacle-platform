import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/jobs-fields.lt";
import ar from "#translations/public/jobs-fields.ar";
import pl from "#translations/public/jobs-fields.pl";
import cs from "#translations/public/jobs-fields.cs";
import de from "#translations/public/jobs-fields.de";

// The names of the fixed values of a vacancy that the search and the vacancy pages show: the employment types, the pay
// periods (as a label, and as they read after an amount) and the recruitment preferences.
export const en = {
  employmentTypes: { full_time: "Full time", part_time: "Part time", contract: "Contract", temporary: "Temporary", seasonal: "Seasonal" },
  salaryPeriods: { hour: "Per hour", month: "Per month", year: "Per year" },
  salaryPeriodsInline: { hour: "per hour", month: "per month", year: "per year" },
  recruitment: { local: "Local candidates", international: "International candidates", both: "Local and international candidates" },
};

export const jobFieldMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./jobs-fields.lt"),
  ar: () => import("./jobs-fields.ar"),
  pl: () => import("./jobs-fields.pl"),
  cs: () => import("./jobs-fields.cs"),
  de: () => import("./jobs-fields.de"),
});
