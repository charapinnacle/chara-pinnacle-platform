import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/reference-data.lt";
import ar from "#translations/admin/reference-data.ar";
import pl from "#translations/admin/reference-data.pl";
import cs from "#translations/admin/reference-data.cs";
import de from "#translations/admin/reference-data.de";

// The industries and occupations editors of the admin console, which share their form: a name and its search words. The
// names themselves are data and keep the words the administrator gave them.
export const en = {
  name: "Name",
  searchWords: "Search words",
  edit: "Edit",
  editTitle: (name: string) => `Edit ${name}`,
  saved: (name: string) => `${name} is saved`,
  none: "None",
  actions: "Actions",
  errors: {
    nameTooShort: "Name must be at least 2 characters.",
    nameTooLong: "Name must be 120 characters or fewer.",
    nameControl: "Name cannot contain control characters.",
    tooManyWords: (max: number) => `Enter at most ${max} search words.`,
    wordTooLong: (max: number) => `Each search word can have at most ${max} characters.`,
    nameLength: "Enter a name of 2 to 120 characters.",
  },
  industries: {
    title: "Industries",
    intro:
      "The industries companies, vacancies and candidates choose from. A change shows in every industry list at once and is recorded in the audit log.",
    failure: "The industry was not saved",
    add: "Add industry",
    addTitle: "Add an industry",
    nameHint: "As every industry list shows it.",
    wordsHint: "Separated by commas, for example logistics, freight, warehouse. Typing one of them finds this industry.",
    save: "Save industry",
    listDescription: "Each industry is found by its name and by its search words.",
    industry: "Industry",
    otherTitle: "Named under Other",
    otherDescription:
      "What companies typed when they chose Other. For a name that comes up often, add a search word to an industry or add an industry.",
    noOther: "No company has chosen Other yet",
    companies: "Companies",
    nameTaken: "Another industry already has this name.",
    limitReached: "No more industries can be added: the four free codes are in use.",
  },
  occupations: {
    title: "Occupations",
    intro:
      "The occupations candidates, vacancies and partners choose from, one for each ISCO-08 group. To make a job title people type find its occupation, add it as a search word. A change shows in every occupation list at once and is recorded in the audit log.",
    failure: "The occupation was not saved",
    nameHint: "As every occupation list shows it.",
    wordsHint: "Separated by commas, for example DevOps, backend, full stack. Typing one of them finds this occupation.",
    save: "Save occupation",
    find: "Find an occupation",
    findHint: "Part of the name, a search word or the code.",
    noMatch: "No occupation matches",
    occupation: "Occupation",
    code: "Code",
    nameTaken: "Another occupation already has this name.",
  },
};

export const referenceDataMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./reference-data.lt"),
  ar: () => import("./reference-data.ar"),
  pl: () => import("./reference-data.pl"),
  cs: () => import("./reference-data.cs"),
  de: () => import("./reference-data.de"),
});
