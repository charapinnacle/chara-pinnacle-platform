import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/passport-common.lt";
import ar from "#translations/worker/passport-common.ar";
import pl from "#translations/worker/passport-common.pl";
import cs from "#translations/worker/passport-common.cs";
import de from "#translations/worker/passport-common.de";

// The controls every section of the passport shares: the country placeholder, the busy label, and editing and removing an
// entry.
export const en = {
  chooseCountry: "Choose a country",
  saving: "Saving...",
  cancel: "Cancel",
  edit: "Edit",
  remove: "Remove",
  removeQuestion: (name: string) => `Remove ${name}?`,
  removedFromPassport: "It is removed from your passport. You can add it again later.",
  couldNotRemove: "Could not remove it",
  optional: "Optional.",
};

export const passportCommonMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./passport-common.lt"),
  ar: () => import("./passport-common.ar"),
  pl: () => import("./passport-common.pl"),
  cs: () => import("./passport-common.cs"),
  de: () => import("./passport-common.de"),
});
