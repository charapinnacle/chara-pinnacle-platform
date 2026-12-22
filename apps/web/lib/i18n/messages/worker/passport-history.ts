import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-history.lt";
import ar from "#translations/worker/passport-history.ar";
import pl from "#translations/worker/passport-history.pl";
import cs from "#translations/worker/passport-history.cs";
import de from "#translations/worker/passport-history.de";

// The passport sections whose entries open in a dialog: education, training and employment history, and the years and
// months an entry shows.
export const en = {
  years: (start: number, end: number) => `${start} to ${end}`,
  yearsSince: (start: number) => `${start} to now`,
  education: {
    none: "No education added yet",
    list: "Education",
    removed: "Education removed",
    add: "Add education",
    edit: "Edit education",
    failed: "Could not save the education",
    saved: "Education saved",
    added: "Education added",
    qualificationHint: "For example High school diploma, Diploma in Welding, Bachelor of Engineering.",
    startYear: "Start year",
    startYearHint: (first: number) => `Optional, from ${first}.`,
    endYear: "End year",
    endYearHint: "Optional; the expected year if you are still studying.",
    save: "Save education",
  },
  training: {
    none: "No training added yet",
    list: "Training",
    removed: "Training removed",
    add: "Add training",
    limit: (max: number) => `You can add up to ${max} training entries.`,
    edit: "Edit training",
    failed: "Could not save the training",
    saved: "Training saved",
    added: "Training added",
    yearCompleted: "Year completed",
    yearHint: (first: number) => `From ${first} to this year.`,
    save: "Save training",
  },
  employment: {
    monthHint: "Month and year, for example 2019-03.",
    none: "No employment history added yet",
    list: "Employment history",
    period: (country: string, from: string, to: string) => `(${country}, ${from} to ${to})`,
    current: (country: string, from: string) => `(${country}, ${from} to now)`,
    removed: "Employment history entry removed",
    add: "Add employment",
    limit: (max: number) => `You can add up to ${max} employment history entries.`,
    edit: "Edit employment",
    failed: "Could not save the employment",
    saved: "Employment saved",
    added: "Employment added",
    employerName: "Employer name (optional)",
    country: "Country",
    from: "From",
    to: "To",
    stillWorking: "I still work here",
    save: "Save employment",
  },
};

export const passportHistoryMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-history.lt"),
  ar: () => import("./passport-history.ar"),
  pl: () => import("./passport-history.pl"),
  cs: () => import("./passport-history.cs"),
  de: () => import("./passport-history.de"),
});
