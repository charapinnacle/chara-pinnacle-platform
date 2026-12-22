import { formatCount } from "@/lib/i18n/format";
import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-hiring-rules.lt";
import ar from "#translations/network/workforce-hiring-rules.ar";
import pl from "#translations/network/workforce-hiring-rules.pl";
import cs from "#translations/network/workforce-hiring-rules.cs";
import de from "#translations/network/workforce-hiring-rules.de";

// The field errors of the direct-hiring rules editor and of its server actions (FR-Q5 AC3, AC10), and the answer to a save
// that changed nothing. The rest of the editor is in admin/direct-hiring-rules.ts.
export const en = {
  errors: {
    chooseCountry: "Choose a country",
    enterNotice: "Enter the notice.",
    noticeTooShort: (min: number) => `Write a notice of at least ${min} characters`,
    noticeTooLong: (max: number) => `The notice can have at most ${formatCount(max, "en")} characters`,
    noticeOneParagraph: "Write the notice as one paragraph without line breaks.",
    enterReference: "Enter the legal opinion reference.",
    referenceTooLong: (max: number) => `The reference can have at most ${max} characters`,
    referenceOneLine: "Enter the reference on one line.",
    chooseRule: "Choose a rule.",
    otherDestination: "Choose a destination other than the source country, or all destinations.",
    reasonRange: "Give a reason of 10 to 500 characters.",
    noticeRange: (min: number, max: number) => `Write a notice of ${min} to ${formatCount(max, "en")} characters`,
    referenceRange: (max: number) => `Enter a reference of 1 to ${max} characters`,
    alreadyDeleted: "This rule was already deleted.",
  },
  unchanged: "Nothing changed. To record a review, update the legal opinion reference.",
};

export const workforceHiringRulesMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-hiring-rules.lt"),
  ar: () => import("./workforce-hiring-rules.ar"),
  pl: () => import("./workforce-hiring-rules.pl"),
  cs: () => import("./workforce-hiring-rules.cs"),
  de: () => import("./workforce-hiring-rules.de"),
});
