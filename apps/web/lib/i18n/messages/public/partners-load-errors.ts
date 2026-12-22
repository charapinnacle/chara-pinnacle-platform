import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of the profile and the two directories, which are Client Components.
export const en = {
  profile: "The profile could not be loaded",
  recruitment: "The recruitment partners could not be loaded",
  staffing: "The staffing partners could not be loaded",
};

export const partnersLoadErrorMessages = await defineMessages(en, {
  lt: () => import("./partners-load-errors.lt"),
  ar: () => import("./partners-load-errors.ar"),
  pl: () => import("./partners-load-errors.pl"),
  cs: () => import("./partners-load-errors.cs"),
  de: () => import("./partners-load-errors.de"),
});
