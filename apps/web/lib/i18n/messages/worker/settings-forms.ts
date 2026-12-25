import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/worker/settings-forms.lt";
import ar from "#translations/worker/settings-forms.ar";
import pl from "#translations/worker/settings-forms.pl";
import cs from "#translations/worker/settings-forms.cs";
import de from "#translations/worker/settings-forms.de";

// The two forms of the settings: a company user's display name and the email choice per notification kind.
export const en = {
  displayName: {
    notSaved: "Your name was not saved",
    saved: "Name saved",
    label: "Your name",
    saving: "Saving...",
    save: "Save",
    tooLong: "Use 100 characters or fewer.",
  },
  emailKinds: {
    notSaved: "The email choices were not saved",
    saved: "Email choices saved",
    legend: "Email me about",
    save: "Save email choices",
  },
};

export const settingsFormMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./settings-forms.lt"),
  ar: () => import("./settings-forms.ar"),
  pl: () => import("./settings-forms.pl"),
  cs: () => import("./settings-forms.cs"),
  de: () => import("./settings-forms.de"),
});
