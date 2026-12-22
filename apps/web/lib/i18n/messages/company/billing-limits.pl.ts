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

function polish(label: string, base = label): LimitTexts {
  const name = label.charAt(0).toLowerCase() + label.slice(1);
  return {
    label,
    noun: (count) => plural("pl", count, { other: name }),
    usage: (used, limit) => `${label}: ${formatCount(used, "pl")} z ${formatCount(limit, "pl")}`,
    refused: `${label}: osiągnięto limit twojego planu.`,
    notIncluded: `${base}: brak w twoim planie.`,
    notIncludedIn: (plan) => `${base}: brak w twoim planie ${plan}.`,
    includes: (plan, value) => `${plan} – ${formatCount(value, "pl")}`,
    comparison: (parts) => `${label}: ${parts}.`,
  };
}

export default {
  limits: {
    active_jobs: polish("Otwarte oferty pracy"),
    members: polish("Członkowie zespołu"),
    markets: polish("Obsługiwane kraje"),
    listed_occupations: polish("Wymienione zawody"),
    workforce_listings: polish("Ogłoszenia kadrowe"),
    candidate_submissions_per_month: polish("Zgłoszenia kandydatów w tym miesiącu", "Zgłoszenia kandydatów"),
    messages_per_month: polish("Wiadomości w tym miesiącu", "Wiadomości"),
    active_requirements: polish("Otwarte zapotrzebowania kadrowe"),
    partner_invitations_per_requirement: polish("Zaproszenia"),
  },
  responses: {
    jobOrders: polish("Odpowiedzi na zlecenia rekrutacyjne w tym miesiącu", "Odpowiedzi na zlecenia rekrutacyjne"),
    workforceRequests: polish("Odpowiedzi na zapytania o pracowników w tym miesiącu", "Odpowiedzi na zapytania o pracowników"),
  },
  items: polish("Elementy"),
  genericLimit: "Osiągnięto limit twojego planu.",
  onPlan: (usage: string, plan: string) => `${usage} w twoim planie ${plan}.`,
  onYourPlan: (usage: string) => `${usage} w twoim planie.`,
  resetsOn: (date: string) => `Licznik zacznie się od nowa ${date}.`,
  noLimit: (plan: string) => `${plan} – bez limitu`,
  separator: "; ",
  unlimited: "Bez limitu",
  usedOf: (used: number, limit: number) => `${formatCount(used, "pl")} z ${formatCount(limit, "pl")}`,
  upgradeToAddMore: "<link>Zmień plan na wyższy</link>, aby dodać więcej.",
} satisfies Translation<typeof en>;
