import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/requirement-errors.lt";
import ar from "#translations/network/requirement-errors.ar";
import pl from "#translations/network/requirement-errors.pl";
import cs from "#translations/network/requirement-errors.cs";
import de from "#translations/network/requirement-errors.de";

// The titles of the error boundaries, which are client components and so take only these.
export const en = {
  list: "The workforce requirements could not be loaded",
  partners: "The partner suggestions could not be loaded",
};

export const requirementErrorTexts = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./requirement-errors.lt"),
  ar: () => import("./requirement-errors.ar"),
  pl: () => import("./requirement-errors.pl"),
  cs: () => import("./requirement-errors.cs"),
  de: () => import("./requirement-errors.de"),
});
