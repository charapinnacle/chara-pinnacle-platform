import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/public/partners-load-errors.lt";
import ar from "#translations/public/partners-load-errors.ar";
import pl from "#translations/public/partners-load-errors.pl";
import cs from "#translations/public/partners-load-errors.cs";
import de from "#translations/public/partners-load-errors.de";

// The titles of the error pages of the profile and the two directories, which are Client Components.
export const en = {
  profile: "The profile could not be loaded",
  recruitment: "The recruitment partners could not be loaded",
  staffing: "The staffing partners could not be loaded",
};

export const partnersLoadErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./partners-load-errors.lt"),
  ar: () => import("./partners-load-errors.ar"),
  pl: () => import("./partners-load-errors.pl"),
  cs: () => import("./partners-load-errors.cs"),
  de: () => import("./partners-load-errors.de"),
});
