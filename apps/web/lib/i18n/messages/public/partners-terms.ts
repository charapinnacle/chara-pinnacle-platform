import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// A partner's standard terms and track record: the refusals of their form and the lines of the public profile.
export const en = {
  errors: {
    noteTooLong: (max: number) => `Write at most ${formatCount(max, "en")} characters.`,
    noteCharacters: "Remove line breaks and special characters.",
    placements: (max: number) => `Enter a whole number from 0 to ${formatCount(max, "en")}.`,
    countries: (max: number) => `Choose at most ${formatCount(max, "en")} countries.`,
  },
  lines: {
    noGuarantee: "No replacement guarantee",
    freeReplacement: (days: number) =>
      `Free replacement within ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })}`,
    shortestAssignment: (weeks: number) =>
      `Shortest assignment ${formatCount(weeks, "en")} ${plural("en", weeks, { one: "week", other: "weeks" })}`,
    placed: (count: number) =>
      `${formatCount(count, "en")} ${plural("en", count, { one: "worker", other: "workers" })} placed in the last 12 months`,
    placedIn: (countries: string) => `Placed in ${countries}`,
    listSeparator: ", ",
  },
};

export const partnersTermsMessages = await defineMessages(en, {
  lt: () => import("./partners-terms.lt"),
  ar: () => import("./partners-terms.ar"),
  pl: () => import("./partners-terms.pl"),
  cs: () => import("./partners-terms.cs"),
  de: () => import("./partners-terms.de"),
});
