import { defineMessages } from "@/lib/i18n/messages";

// The search of the home page, a Client Component: a module of its own, so it ships only these.
export const en = {
  searchJobs: "Search jobs",
  what: "What",
  whatHint: "Job title, skill or occupation",
  country: "Country",
  anyCountry: "Any country",
  city: "City",
  anyCity: "Any city",
  noSuggestion: "No suggestion",
  noCountryMatches: "No country matches",
};

export const heroSearchMessages = await defineMessages(en, {
  lt: () => import("./hero-search.lt"),
  ar: () => import("./hero-search.ar"),
  pl: () => import("./hero-search.pl"),
  cs: () => import("./hero-search.cs"),
  de: () => import("./hero-search.de"),
});
