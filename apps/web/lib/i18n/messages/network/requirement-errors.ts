import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error boundaries, which are client components and so take only these.
export const en = {
  list: "The workforce requirements could not be loaded",
  partners: "The partner suggestions could not be loaded",
};

export const requirementErrorTexts = await defineMessages(en, {
  lt: () => import("./requirement-errors.lt"),
  ar: () => import("./requirement-errors.ar"),
  pl: () => import("./requirement-errors.pl"),
  cs: () => import("./requirement-errors.cs"),
  de: () => import("./requirement-errors.de"),
});
