import { defineMessages } from "@/lib/i18n/messages";

// The names of the fixed values of a vacancy that the search and the vacancy pages show: the employment types, the pay
// periods (as a label, and as they read after an amount) and the recruitment preferences.
export const jobFieldMessages = defineMessages({
  en: {
    employmentTypes: { full_time: "Full time", part_time: "Part time", contract: "Contract", temporary: "Temporary", seasonal: "Seasonal" },
    salaryPeriods: { hour: "Per hour", month: "Per month", year: "Per year" },
    salaryPeriodsInline: { hour: "per hour", month: "per month", year: "per year" },
    recruitment: { local: "Local candidates", international: "International candidates", both: "Local and international candidates" },
  },
  lt: {
    employmentTypes: { full_time: "Visu etatu", part_time: "Ne visu etatu", contract: "Pagal sutartį", temporary: "Laikinas", seasonal: "Sezoninis" },
    salaryPeriods: { hour: "Per valandą", month: "Per mėnesį", year: "Per metus" },
    salaryPeriodsInline: { hour: "per valandą", month: "per mėnesį", year: "per metus" },
    recruitment: { local: "Vietiniai kandidatai", international: "Tarptautiniai kandidatai", both: "Vietiniai ir tarptautiniai kandidatai" },
  },
  ar: {
    employmentTypes: { full_time: "دوام كامل", part_time: "دوام جزئي", contract: "عقد", temporary: "مؤقت", seasonal: "موسمي" },
    salaryPeriods: { hour: "بالساعة", month: "شهريًا", year: "سنويًا" },
    salaryPeriodsInline: { hour: "بالساعة", month: "شهريًا", year: "سنويًا" },
    recruitment: { local: "مرشحون محليون", international: "مرشحون دوليون", both: "مرشحون محليون ودوليون" },
  },
  pl: {
    employmentTypes: { full_time: "Pełny etat", part_time: "Część etatu", contract: "Kontrakt", temporary: "Praca tymczasowa", seasonal: "Praca sezonowa" },
    salaryPeriods: { hour: "Za godzinę", month: "Miesięcznie", year: "Rocznie" },
    salaryPeriodsInline: { hour: "za godzinę", month: "miesięcznie", year: "rocznie" },
    recruitment: { local: "Kandydaci lokalni", international: "Kandydaci zagraniczni", both: "Kandydaci lokalni i zagraniczni" },
  },
  cs: {
    employmentTypes: { full_time: "Plný úvazek", part_time: "Částečný úvazek", contract: "Kontrakt", temporary: "Dočasná práce", seasonal: "Sezónní práce" },
    salaryPeriods: { hour: "Za hodinu", month: "Měsíčně", year: "Ročně" },
    salaryPeriodsInline: { hour: "za hodinu", month: "měsíčně", year: "ročně" },
    recruitment: { local: "Místní uchazeči", international: "Zahraniční uchazeči", both: "Místní i zahraniční uchazeči" },
  },
  de: {
    employmentTypes: { full_time: "Vollzeit", part_time: "Teilzeit", contract: "Auf Vertragsbasis", temporary: "Befristet", seasonal: "Saisonal" },
    salaryPeriods: { hour: "Pro Stunde", month: "Pro Monat", year: "Pro Jahr" },
    salaryPeriodsInline: { hour: "pro Stunde", month: "pro Monat", year: "pro Jahr" },
    recruitment: { local: "Lokale Bewerber", international: "Internationale Bewerber", both: "Lokale und internationale Bewerber" },
  },
});
