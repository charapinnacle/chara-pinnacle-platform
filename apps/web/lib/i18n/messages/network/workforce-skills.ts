import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/workforce-skills.lt";
import ar from "#translations/network/workforce-skills.ar";
import pl from "#translations/network/workforce-skills.pl";
import cs from "#translations/network/workforce-skills.cs";
import de from "#translations/network/workforce-skills.de";

// The skills of the workers of a listing: the field errors of the form and the minimum experience in the one-line summary.
export const en = {
  levelWithoutLanguage: "Choose the language of this level.",
  levelFromList: "Choose a level from A1 to C2.",
  experienceRange: "Enter a number of years from 0 to 50.",
  certificatesTooLong: (max: number) => `The certificates and tests must have ${formatCount(max, "en")} characters or fewer.`,
  controlCharacters: "Remove the control characters.",
  atLeastYears: (years: number) => `at least ${formatCount(years, "en")} ${plural("en", years, { one: "year", other: "years" })}`,
};

export const workforceSkillsMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./workforce-skills.lt"),
  ar: () => import("./workforce-skills.ar"),
  pl: () => import("./workforce-skills.pl"),
  cs: () => import("./workforce-skills.cs"),
  de: () => import("./workforce-skills.de"),
});
