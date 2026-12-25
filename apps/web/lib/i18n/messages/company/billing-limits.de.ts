import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-limits";

// The texts of one plan limit: its label, the counted noun, the usage, the refusal at the limit, the line of a limit of 0,
// and the comparison with the higher plans.
type LimitTexts = {
  label: string;
  noun: (count: number) => string;
  usage: (used: number, limit: number) => string;
  refused: string;
  notIncluded: string;
  notIncludedIn: (plan: string) => string;
  includes: (plan: string, value: number) => string;
  comparison: (parts: string) => string;
};

// German keeps the capital of a noun, so the name after a colon is given.
function german(label: string, name: string, base = label): LimitTexts {
  return {
    label,
    noun: (count) => plural("de", count, { other: name }),
    usage: (used, limit) => `${label}: ${formatCount(used, "de")} von ${formatCount(limit, "de")}`,
    refused: `${label}: Das Limit Ihres Tarifs ist erreicht.`,
    notIncluded: `${base}: nicht in Ihrem Tarif enthalten.`,
    notIncludedIn: (plan) => `${base}: nicht in Ihrem Tarif ${plan} enthalten.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "de")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

export default {
  limits: {
    active_jobs: german("Offene Stellen", "offene Stellen"),
    members: german("Teammitglieder", "Teammitglieder"),
    markets: german("Bediente Länder", "bediente Länder"),
    listed_occupations: german("Gelistete Berufe", "gelistete Berufe"),
    workforce_listings: german("Arbeitskräfteangebote", "Arbeitskräfteangebote"),
    candidate_submissions_per_month: german(
      "Kandidatenvorschläge in diesem Monat",
      "Kandidatenvorschläge in diesem Monat",
      "Kandidatenvorschläge",
    ),
    messages_per_month: german("Nachrichten in diesem Monat", "Nachrichten in diesem Monat", "Nachrichten"),
    active_requirements: german("Offene Personalbedarfe", "offene Personalbedarfe"),
    partner_invitations_per_requirement: german("Einladungen", "Einladungen"),
  },
  responses: {
    jobOrders: german(
      "Angebote auf Personalaufträge in diesem Monat",
      "Angebote auf Personalaufträge in diesem Monat",
      "Angebote auf Personalaufträge",
    ),
    workforceRequests: german(
      "Angebote auf Personalanfragen in diesem Monat",
      "Angebote auf Personalanfragen in diesem Monat",
      "Angebote auf Personalanfragen",
    ),
  },
  items: german("Einträge", "Einträge"),
  genericLimit: "Das Limit Ihres Tarifs ist erreicht.",
  onPlan: (usage: string, plan: string) => `${usage} in Ihrem Tarif ${plan}.`,
  onYourPlan: (usage: string) => `${usage} in Ihrem Tarif.`,
  resetsOn: (date: string) => `Die Zählung beginnt am ${date} von vorn.`,
  noLimit: (plan: string) => `${plan} – ohne Limit`,
  separator: "; ",
  unlimited: "Unbegrenzt",
  usedOf: (used: number, limit: number) => `${formatCount(used, "de")} von ${formatCount(limit, "de")}`,
  upgradeToAddMore: "<link>Upgraden Sie Ihren Tarif</link>, um mehr hinzuzufügen.",
} satisfies Translation<typeof en>;
