import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-page.lt";
import ar from "#translations/worker/passport-page.ar";
import pl from "#translations/worker/passport-page.pl";
import cs from "#translations/worker/passport-page.cs";
import de from "#translations/worker/passport-page.de";

// The passport page: its title, the card with the worker's name, the index of sections and the title and description of
// each section.
export const en = {
  title: "CHARA Worker Passport",
  description: "Your profile as employers see it once you share it. Every part saves on its own.",
  yourName: "Your name",
  addHeadline: "Add a headline and your country below.",
  profileSections: "Profile sections",
  groups: {
    aboutYou: "About you",
    experience: "Experience",
    lookingFor: "What you are looking for",
    visibility: "Visibility and documents",
  },
  links: {
    basics: "Your details",
    occupation: "Occupation",
    skills: "Skills",
    languages: "Languages",
    experience: "Experience and availability",
    education: "Education",
    training: "Training",
    employmentHistory: "Employment history",
    countries: "Countries",
    industries: "Industries",
    employmentTypes: "Employment types",
    authorizations: "Work authorisation",
    findWorkers: "Find Workers",
    documents: "Documents",
    accessLog: "Access log",
  },
  sections: {
    completeness: "Completeness",
    preferredCountries: "Preferred countries",
    preferredIndustries: "Preferred industries",
    preferredEmploymentTypes: "Preferred employment types",
    documents: "Manage documents",
  },
  descriptions: {
    education: "Schools, colleges and universities.",
    training: "Courses and qualifications you completed.",
    employmentHistory: "The jobs you have had, by month.",
    authorizations: "The countries where you may work. Add only the country and, if there is one, the date it expires.",
    findWorkers:
      "Employers and recruitment companies look for workers in Find Workers. They see your card only if you turn it on, and never your name.",
    documents: "Only you can see your documents: they are stored privately and you can download, rename or delete them here.",
    accessLog:
      "Every time an organisation opens one of your documents, it is recorded here with the date and time. If you do not recognise an entry, report it.",
  },
};

export const passportPageMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-page.lt"),
  ar: () => import("./passport-page.ar"),
  pl: () => import("./passport-page.pl"),
  cs: () => import("./passport-page.cs"),
  de: () => import("./passport-page.de"),
});
