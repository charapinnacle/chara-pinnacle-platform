import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/admin/direct-hiring-rules.lt";
import ar from "#translations/admin/direct-hiring-rules.ar";
import pl from "#translations/admin/direct-hiring-rules.pl";
import cs from "#translations/admin/direct-hiring-rules.cs";
import de from "#translations/admin/direct-hiring-rules.de";

// The direct-hiring rules editor of the admin console (FR-Q5 AC10): the page, the list with each rule's age, the add,
// edit and delete dialogs and the history of changes. A country stands alone after a label in Lithuanian, Polish, Czech
// and German, whose nouns change with the case; "pair" is a source and a destination, as "Nepal, All destinations".
export const en = {
  title: "Direct-hiring rules",
  intro:
    "Per source country, and optionally per destination, whether employers may hire workers directly, need a licensed partner or may not hire directly. The source is the country where the worker lives now. A country without a rule allows direct hiring with the general notice of the platform settings. Set rules only after legal review; partner channels stay available whatever the rule.",
  rules: {
    allowed: "Direct hiring allowed",
    licensed_partner_required: "Licensed partner required",
    blocked: "Direct hiring blocked",
  },
  allDestinations: "All destinations",
  list: {
    title: "Rules",
    description:
      "One rule per source country and destination. A rule for a single destination comes before the rule for all destinations of the same source country.",
    empty: "No rules yet, direct hiring is allowed with the general notice",
    columns: ["Countries", "Rule", "Notice", "Legal opinion", "Last change", "Actions"],
    toDestination: (destination: string) => `to ${destination}`,
    changedToday: "Last changed today",
    changedDaysAgo: (days: number) => `Last changed ${formatCount(days, "en")} ${plural("en", days, { one: "day", other: "days" })} ago`,
    by: (name: string) => ` by ${name}`,
    reviewDue: "Review due",
  },
  dialog: {
    failure: "The rule was not saved",
    edit: (pair: string) => `Edit<sr> the rule for ${pair}</sr>`,
    editTitle: (pair: string) => `Edit the rule for ${pair}`,
    add: "Add rule",
    addTitle: "Add a rule",
    intro:
      "Set a rule only after legal review. The notice is shown to employers and workers; the legal opinion reference is seen by administrators only. This is not legal advice to anyone.",
    sourceCountry: "Source country",
    destination: "Destination",
    destinationCountry: "Destination country",
    sourceHint: "The country where the worker lives now, never a nationality.",
    chooseCountry: "Choose a country",
    noCountry: "No matching country",
    destinationHint: "Leave as all destinations for a rule that applies to every country of work.",
    rule: "Rule",
    chooseRule: "Choose a rule",
    notice: "Notice",
    noticeHint: (min: number, max: number) => `Shown where the rule applies. ${min} to ${formatCount(max, "en")} characters, one paragraph.`,
    reference: "Legal opinion reference",
    referenceHint: (max: number) => `Required. The opinion this rule rests on, 1 to ${max} characters.`,
    save: "Save rule",
    saved: "The rule is saved",
  },
  remove: {
    button: (pair: string) => `Delete<sr> the rule for ${pair}</sr>`,
    title: (pair: string) => `Delete the rule for ${pair}`,
    failure: "The rule was not deleted",
    done: "The rule is deleted",
    submit: "Delete rule",
    consequencePair: (source: string, destination: string) =>
      `Workers in ${source} hired for ${destination} then follow the rule for all destinations of ${source}, or the default if there is none: direct hiring allowed with the general notice.`,
    consequenceSource: (source: string) =>
      `${source} returns to the default: direct hiring allowed with the general notice, except where a rule for a single destination remains.`,
  },
  history: {
    title: "Changes",
    description: "The latest 50 changes, newest first, with the administrator and the reason.",
    empty: "No changes recorded",
    caption: "Changes of the direct-hiring rules, newest first",
    columns: ["Time", "Administrator", "Change", "Reason"],
    formerAdministrator: "Former administrator",
    noneRecorded: "None recorded",
    pair: (source: string, destination: string) => `${source} → ${destination}`,
    allDestinations: "all destinations",
    added: (pair: string, rule: string) => `Added ${pair}: ${rule}`,
    deleted: (pair: string, rule: string) => `Deleted ${pair}: ${rule}`,
    changed: (pair: string, changes: string) => `Changed ${pair}: ${changes}`,
    ruleChange: (from: string, to: string) => `rule ${from} → ${to}`,
    noticeChange: "notice",
    opinionChange: (from: string, to: string) => `legal opinion ${from} → ${to}`,
    separator: "; ",
    changedARule: "Changed a rule",
  },
};

export const directHiringRulesMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./direct-hiring-rules.lt"),
  ar: () => import("./direct-hiring-rules.ar"),
  pl: () => import("./direct-hiring-rules.pl"),
  cs: () => import("./direct-hiring-rules.cs"),
  de: () => import("./direct-hiring-rules.de"),
});
