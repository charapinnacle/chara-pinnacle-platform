import { defineMessages } from "@/lib/i18n/messages";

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

export const settingsFormMessages = await defineMessages(en, {
  lt: () => import("./settings-forms.lt"),
  ar: () => import("./settings-forms.ar"),
  pl: () => import("./settings-forms.pl"),
  cs: () => import("./settings-forms.cs"),
  de: () => import("./settings-forms.de"),
});
