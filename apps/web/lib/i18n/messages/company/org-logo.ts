import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/company/org-logo.lt";
import ar from "#translations/company/org-logo.ar";
import pl from "#translations/company/org-logo.pl";
import cs from "#translations/company/org-logo.cs";
import de from "#translations/company/org-logo.de";

// The company logo on the company profile: the file rule, its refusals and the upload controls.
export const en = {
  fileRule: "A PNG, JPG or WebP image of up to 1 MB, square works best.",
  chooseType: "Choose a PNG, JPG or WebP image.",
  tooLarge: "Choose an image of up to 1 MB.",
  notSaved: "The logo was not saved",
  uploading: "Uploading the logo…",
  notSent: "The image could not be sent. Try again.",
  saved: "Logo saved",
  notRemoved: "The logo was not removed",
  removed: "Logo removed",
  heading: "Company logo",
  shownOn: "Shown on your company page and in the directories.",
  replace: "Replace logo",
  upload: "Upload logo",
  remove: "Remove logo",
};

export const orgLogoMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./org-logo.lt"),
  ar: () => import("./org-logo.ar"),
  pl: () => import("./org-logo.pl"),
  cs: () => import("./org-logo.cs"),
  de: () => import("./org-logo.de"),
});
