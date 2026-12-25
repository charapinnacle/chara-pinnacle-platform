import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/agency-work.lt";
import ar from "#translations/network/agency-work.ar";
import pl from "#translations/network/agency-work.pl";
import cs from "#translations/network/agency-work.cs";
import de from "#translations/network/agency-work.de";

// The notice of a destination's agency-work rules, where an employer asks a staffing company for workers. The rules
// themselves (title, notice) stay as the database holds them.
export const en = {
  heading: "Before you use a staffing company here",
  source: "Source",
  sourceFor: (title: string) => ` for ${title} (opens in a new tab)`,
  checked: (date: string) => `, checked ${date}`,
  disclaimer: "General information, not legal advice. Check with the authority or a lawyer before you decide.",
};

export const agencyWorkMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./agency-work.lt"),
  ar: () => import("./agency-work.ar"),
  pl: () => import("./agency-work.pl"),
  cs: () => import("./agency-work.cs"),
  de: () => import("./agency-work.de"),
});
