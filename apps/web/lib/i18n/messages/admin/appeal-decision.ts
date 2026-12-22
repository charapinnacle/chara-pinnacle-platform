import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/admin/appeal-decision.lt";
import ar from "#translations/admin/appeal-decision.ar";
import pl from "#translations/admin/appeal-decision.pl";
import cs from "#translations/admin/appeal-decision.cs";
import de from "#translations/admin/appeal-decision.de";

// The dialog in which a second Trust & Safety administrator upholds or reverses a decision (FR-S1 AC9).
export const en = {
  words: {
    uphold: { open: "Uphold the decision", title: "Uphold the decision", confirm: "Uphold decision", done: "The decision is upheld" },
    restore: { open: "Reverse the decision", title: "Reverse the decision", confirm: "Reverse decision", done: "The decision is reversed" },
  },
  nothingChanges: "Nothing changes; the decision stays in place.",
  statementOfReasons: "Statement of reasons",
  reasonHint: (counter: string) => `Required, 10 to 2000 characters. ${counter} used. The person who appealed is sent it with the outcome.`,
  failure: "The decision on the appeal was not saved",
};

export const appealDecisionMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./appeal-decision.lt"),
  ar: () => import("./appeal-decision.ar"),
  pl: () => import("./appeal-decision.pl"),
  cs: () => import("./appeal-decision.cs"),
  de: () => import("./appeal-decision.de"),
});
