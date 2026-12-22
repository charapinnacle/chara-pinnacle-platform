import { defineMessages } from "@/lib/i18n/messages";

// The names of the fixed values of a vacancy that the search and the vacancy pages show: the employment types, the pay
// periods (as a label, and as they read after an amount) and the recruitment preferences.
export const en = {
  employmentTypes: { full_time: "Full time", part_time: "Part time", contract: "Contract", temporary: "Temporary", seasonal: "Seasonal" },
  salaryPeriods: { hour: "Per hour", month: "Per month", year: "Per year" },
  salaryPeriodsInline: { hour: "per hour", month: "per month", year: "per year" },
  recruitment: { local: "Local candidates", international: "International candidates", both: "Local and international candidates" },
};

export const jobFieldMessages = await defineMessages(en, {
  lt: () => import("./jobs-fields.lt"),
  ar: () => import("./jobs-fields.ar"),
  pl: () => import("./jobs-fields.pl"),
  cs: () => import("./jobs-fields.cs"),
  de: () => import("./jobs-fields.de"),
});
