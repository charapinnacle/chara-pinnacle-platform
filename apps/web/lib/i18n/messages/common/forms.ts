import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/common/forms.lt";
import ar from "#translations/common/forms.ar";
import pl from "#translations/common/forms.pl";
import cs from "#translations/common/forms.cs";
import de from "#translations/common/forms.de";

// The parts of every form: the controls, the error summary and the counter of a text field, and the names of the account
// kinds, the organisation types and the team roles, which many forms and pages show.
export const en = {
  countOf: (count: string, limit: string, noun: string) => `${count} of ${limit} ${noun}`,
  characterCount: (used: number, max: number) => `${formatCount(used, "en")} of ${formatCount(max, "en")} characters`,
  noMatch: "No match",
  showOptions: (label: string) => `Show ${label} options`,
  remove: (name: string) => `Remove ${name}`,
  selectDate: "Select a date",
  noDateChosen: "No date chosen",
  chooseDate: "Choose a date",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  month: "Month",
  year: "Year",
  today: "Today",
  clear: "Clear",
  atLeastCharacters: (count: number) => `At least ${count} characters`,
  showPassword: "Show password",
  hidePassword: "Hide password",
  invalidField: "This field is not valid",
  thereIsAProblem: "There is a problem",
  readFullText: "Read the full text",
  opensInNewTab: "(opens in a new tab)",
  accountKinds: {
    worker: { label: "Worker", description: "Find work and apply to vacancies." },
    company: { label: "Employer", description: "Publish vacancies and hire." },
    recruitment_company: { label: "Recruitment company", description: "Find candidates for employers. Listed after a review by our team." },
    staffing_company: { label: "Staffing company", description: "Supply workers to employers. Listed after a review by our team." },
  },
  kindIsFinal: `This choice cannot be changed later. To use ${BRAND_NAME} as both worker and employer, register a second account with a different email address.`,
  organizationTypes: { employer: "Employer", recruitment_company: "Recruitment company", staffing_company: "Staffing company" },
  memberRoles: { owner: "Owner", admin: "Administrator", member: "Member" },
};

export const formsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./forms.lt"),
  ar: () => import("./forms.ar"),
  pl: () => import("./forms.pl"),
  cs: () => import("./forms.cs"),
  de: () => import("./forms.de"),
});
