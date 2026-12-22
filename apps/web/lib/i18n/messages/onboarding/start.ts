import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/onboarding/start.lt";
import ar from "#translations/onboarding/start.ar";
import pl from "#translations/onboarding/start.pl";
import cs from "#translations/onboarding/start.cs";
import de from "#translations/onboarding/start.de";

const B = BRAND_NAME;

// The first steps of onboarding for every account kind, the owner's two-step set-up and the welcome screen after the last
// step.
export const en = {
  welcomeTitle: "Welcome",
  company: {
    title: "Tell us about your company",
    partnerDescription: "Our team reviews these details before your company is listed. You can edit most of them later.",
    employerDescription: "This is how candidates see you. You can edit most of it later.",
  },
  worker: {
    title: "Create your CHARA Passport",
    description: "One profile for every application. An employer sees it only when you apply to one of their jobs.",
  },
  chooseKind: {
    title: "Choose your account type",
    description: `Tell us how you will use ${B} and accept the documents for it to finish creating your account.`,
  },
  setUp: {
    worker: "Set up your Worker account",
    company: "Set up your Employer account",
    recruitment_company: "Set up your Recruitment company account",
    staffing_company: "Set up your Staffing company account",
  },
  documentChanged: "A document you accepted at sign-up has changed, or was not recorded. Accept the current version to continue.",
  acceptAndContinue: "Accept and continue",
  security: {
    title: "Secure your account",
    description: `As the owner you can see applicants' documents and your company's billing, so ${B} asks for a code from an authenticator app before you open them. It takes about a minute.`,
  },
  welcome: {
    title: (name: string) => `Welcome to ${B}, ${name}`,
    companyDescription: "Your company is set up and your account is protected. Choose where to start.",
    workerDescription: "Your passport is ready. Choose where to start.",
    companyTiles: {
      postJob: { title: "Post your first job", text: "Describe the role and publish it." },
      invite: { title: "Invite your team", text: "Hire together with your colleagues." },
      plan: { title: "Review your plan", text: "Compare the plans and choose yours." },
    },
    workerTiles: {
      search: { title: "Search jobs", text: "Find vacancies that match your skills." },
      passport: { title: "Complete your passport", text: "Add your occupation, skills and languages." },
      availability: { title: "Set availability", text: "Tell employers when you can start." },
    },
  },
};

export const onboardingStartMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./start.lt"),
  ar: () => import("./start.ar"),
  pl: () => import("./start.pl"),
  cs: () => import("./start.cs"),
  de: () => import("./start.de"),
});
