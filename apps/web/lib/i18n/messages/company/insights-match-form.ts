import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";

// The form of CHARA Match, a Client Component, with the messages of its schema and its refusals.
export const en = {
  ariaLabel: "What you need",
  failureTitle: "Could not find matches",
  destination: "Destination country",
  chooseCountry: "Choose a country",
  industry: "Industry",
  chooseIndustry: "Choose an industry",
  occupation: "Occupation",
  searchOccupation: "Search for an occupation",
  noOccupation: "No matching occupation",
  workers: "Number of workers",
  start: "Start date",
  recruitment: "Recruitment type",
  chooseRecruitment: "Choose a recruitment type",
  submit: "Find matches",
  submitting: "Finding matches...",
  notInPlan: "CHARA Match is part of every paid employer plan.",
  upgrade: "Upgrade your plan",
  askOwner: "Ask an owner or admin of your organisation to choose a plan.",
  tooManySearches: "Too many searches. Please wait a minute and try again.",
  errors: {
    selectCountry: "Select a country from the list.",
    selectIndustry: "Select an industry from the list.",
    selectOccupation: "Select an occupation from the list.",
    enterWorkers: "Enter the number of workers.",
    workersRange: (max: number) => `Enter a whole number from 1 to ${formatCount(max, "en")}.`,
    enterStart: "Enter the start date.",
    validDate: "Choose a valid date.",
    startInPast: "The start date cannot be in the past.",
    startTooLate: "Choose a start date within the next 3 years.",
    selectRecruitment: "Select a recruitment type.",
    checkValue: "Check this value and try again.",
  },
};

export const insightsMatchFormMessages = await defineMessages(en, {
  lt: () => import("./insights-match-form.lt"),
  ar: () => import("./insights-match-form.ar"),
  pl: () => import("./insights-match-form.pl"),
  cs: () => import("./insights-match-form.cs"),
  de: () => import("./insights-match-form.de"),
});
