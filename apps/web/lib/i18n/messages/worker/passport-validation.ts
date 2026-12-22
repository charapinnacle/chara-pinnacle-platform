import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-validation.lt";
import ar from "#translations/worker/passport-validation.ar";
import pl from "#translations/worker/passport-validation.pl";
import cs from "#translations/worker/passport-validation.cs";
import de from "#translations/worker/passport-validation.de";

// The refusals of the passport forms (names, headline, skills, languages, dates, training, education, employment history,
// preferences), the CEFR levels and the availability choices.
export const en = {
  firstName: {
    required: "Enter your first name.",
    tooLong: (max: number) => `First name must be ${max} characters or fewer.`,
    pattern: "First name can only contain letters, spaces, hyphens, apostrophes and full stops.",
  },
  lastName: {
    required: "Enter your last name.",
    tooLong: (max: number) => `Last name must be ${max} characters or fewer.`,
    pattern: "Last name can only contain letters, spaces, hyphens, apostrophes and full stops.",
  },
  headlineTooLong: (max: number) => `Headline must be ${max} characters or fewer.`,
  headlineOneLine: "Headline must be one line of plain text.",
  yearsExperience: (max: number) => `Enter a whole number from 0 to ${max}.`,
  chooseCountry: "Choose a country.",
  cityTooLong: (max: number) => `City must be ${max} characters or fewer.`,
  cityControl: "City cannot contain control characters.",
  chooseOccupation: "Choose an occupation from the list.",
  enterSkill: "Enter a skill.",
  skillTooLong: (max: number) => `A skill can have up to ${max} characters.`,
  skillControl: "A skill cannot contain control characters.",
  skillLimit: (max: number) => `You can add up to ${max} skills`,
  skillDuplicate: "You have already added this skill.",
  chooseLanguage: "Choose a language.",
  chooseLevel: "Choose a level.",
  invalidDate: "Choose a valid date.",
  chooseAvailability: "Choose your availability.",
  availableFromWindow: (months: number) => `Choose a date from today to ${months} months ahead.`,
  expiryWindow: (years: number) => `Choose today or a later date, up to ${years} years ahead.`,
  cefr: {
    A1: "A1 (beginner)",
    A2: "A2 (elementary)",
    B1: "B1 (intermediate)",
    B2: "B2 (upper intermediate)",
    C1: "C1 (advanced)",
    C2: "C2 (proficient)",
  },
  availability: { now: "Available now", from_date: "From a date", unavailable: "Not available" },
  month: "Enter a month as YYYY-MM, for example 2019-03.",
  sensitiveDetails: "Do not enter ID numbers, date of birth, nationality, religion, health or other sensitive details.",
  fields: {
    course: "Course",
    provider: "Provider",
    institution: "School, college or university",
    qualification: "Qualification",
    fieldOfStudy: "Field of study",
    role: "Role",
    employerName: "Employer name",
  },
  enter: {
    course: "Enter the course.",
    institution: "Enter the school, college or university.",
    qualification: "Enter the qualification.",
    role: "Enter the role.",
  },
  tooShort: (label: string, min: number) => `${label} must be at least ${min} characters.`,
  tooLong: (label: string, max: number) => `${label} must be ${max} characters or fewer.`,
  oneLine: (label: string) => `${label} must be one line of plain text.`,
  trainingYear: (first: number, last: number) => `Enter a year from ${first} to ${last}.`,
  educationYear: (first: number, last: number) => `Enter a year from ${first} to ${last}, or leave it empty.`,
  endYearBeforeStart: "The end year cannot be before the start year.",
  startMonthFuture: "The start month cannot be in the future.",
  endMonthBeforeStart: "The end month cannot be before the start month.",
  chooseIndustry: "Choose an industry from the list.",
  chooseEmploymentType: "Choose an employment type.",
};

export const passportValidationMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-validation.lt"),
  ar: () => import("./passport-validation.ar"),
  pl: () => import("./passport-validation.pl"),
  cs: () => import("./passport-validation.cs"),
  de: () => import("./passport-validation.de"),
});
