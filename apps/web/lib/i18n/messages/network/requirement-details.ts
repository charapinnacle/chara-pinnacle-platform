import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-details.lt";
import ar from "#translations/network/requirement-details.ar";
import pl from "#translations/network/requirement-details.pl";
import cs from "#translations/network/requirement-details.cs";
import de from "#translations/network/requirement-details.de";

// A workforce requirement as its employer reads it (FR-M1, FR-M2): the fields, the change history and its values, the
// status notice, and the ways on to partners, workers, CHARA Match and vacancies. Outside English the countries follow a
// colon, because their nouns change with the case.
export const en = {
  view: {
    numberOfWorkers: "Number of workers",
    location: "Location",
    furtherDestinations: "Further destination countries",
    industry: "Industry",
    startDate: "Start date",
    projectDuration: "Project duration",
    permanent: "Permanent or open-ended",
    employmentType: "Employment type",
    experience: "Experience",
    notStated: "Not stated",
    salary: "Salary or budget",
    accommodation: "Accommodation",
    workPermit: "Work permit support",
    visa: "Visa support",
    recruitment: "Recruitment",
    partners: "Workforce partners",
    whoCanSeeIt: "Who can see it",
    marketplaceWithName: "Job order marketplace, with your company name",
    marketplaceWithoutName: "Job order marketplace, without your company name",
    publishedOn: "Published on",
    occupations: "Occupations",
    skills: "Skills",
    yes: "Yes",
    no: "No",
  },
  history: {
    loadFailed: "The changes could not be loaded. Reload the page to try again.",
    changedOn: (date: string) => `Changed on <time>${date}</time>`,
    changedOnBy: (date: string, who: string) => `Changed on <time>${date}</time> by ${who}`,
    before: "Before: ",
    after: "After: ",
    none: "None",
    formerMember: "A former member",
    companyMember: "A member of your company",
  },
  notice: {
    closesOn: (date: string) => `Closes on <time>${date}</time>`,
    extendHint: "Extend it if you still need workers; partners can respond until then.",
    pausedNote:
      "A requirement you paused also closes on that date unless you extend it. One paused because your subscription ended stays paused until you reopen it.",
  },
  partners: {
    heading: "Partners for this requirement",
    draft: (countries: string) =>
      `Preview the listed partners that serve ${countries} for these occupations. Publish the requirement to work with them.`,
    published: (countries: string) =>
      `See the listed partners that serve ${countries} for these occupations, with the reasons each one is suggested.`,
    button: "Find partners for this requirement",
  },
  workers: {
    heading: "Workers for this requirement",
    body: "Search the workers who chose to be found, starting with the occupation and destination of this requirement, and save the cards that fit.",
    button: "Find workers for this requirement",
  },
  match: {
    body: "See the workers, recruitment partners and staffing partners whose profiles fit this requirement, and why each one matches.",
    button: "Find matches",
  },
  vacancies: {
    heading: "Vacancies for direct applications",
    loadFailed: "The linked vacancies could not be loaded. Reload the page to try again.",
    introCreate:
      "Candidates do not apply to a workforce requirement. Create one draft vacancy per occupation, check it and publish it to receive applications.",
    introCreated: "Candidates do not apply to a workforce requirement. These vacancies were created from it.",
    anonymous:
      "Partners see this requirement as a job order without your company name. A published vacancy shows your company name, so edit each vacancy before you publish it and leave out anything partners could match to the job order. The vacancies are created without the city and the salary: entering the same city and salary as the job order lets partners link the vacancy to it.",
    list: "Linked vacancies",
    created: (date: string) => `Created ${date}`,
    none: "No vacancies have been created from this requirement yet.",
  },
};

export const requirementDetailTexts = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-details.lt"),
  ar: () => import("./requirement-details.ar"),
  pl: () => import("./requirement-details.pl"),
  cs: () => import("./requirement-details.cs"),
  de: () => import("./requirement-details.de"),
});
