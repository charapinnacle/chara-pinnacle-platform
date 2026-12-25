import type { FindWorkersFilters } from "@/lib/find-workers/search-params";
import type { Locale } from "@/lib/i18n/locale";
import { findWorkersMessages } from "@/lib/i18n/messages/network/find-workers";

type MatchContext = Pick<FindWorkersFilters, "current_country" | "destination" | "work_authorization"> & {
  languages: Record<string, string>;
  countries: Record<string, string>;
};

// The order in which a card says what it matched, whatever order search_workers names them in.
const matchOrder = [
  "occupation",
  "headline",
  "skills",
  "current_country",
  "destination",
  "availability",
  "experience",
  "language",
  "industry",
  "employment_type",
  "work_authorization",
] as const;

type MatchKey = (typeof matchOrder)[number];

function matchText(key: MatchKey, parts: string[], context: MatchContext, lang: Locale): string | null {
  const t = findWorkersMessages(lang);
  const withCountry = (label: string, code: string | undefined) => (code ? t.withCountry(label, context.countries[code] ?? code) : label);
  switch (key) {
    case "current_country":
    case "destination":
    case "work_authorization":
      return withCountry(t.matchLabels[key], context[key]);
    case "language": {
      const [code, level] = parts;
      if (!code || !level) return null;
      return `${context.languages[code] ?? code} (${level})`;
    }
    default:
      return t.matchLabels[key];
  }
}

const isMatchKey = (value: string): value is MatchKey => (matchOrder as readonly string[]).includes(value);

// The "Matched on" line of a card (FR-Q2 AC7): the filters the card matched in a fixed order, with the chosen countries by
// name and the card's own language level; unknown keys are ignored, and a card found without a filter has no line (null).
export function matchedOnText(matchedOn: readonly string[], context: MatchContext, lang: Locale): string | null {
  const items = matchedOn
    .map((entry) => {
      const [key, ...parts] = entry.split(":");
      return isMatchKey(key) ? { key, text: matchText(key, parts, context, lang) } : null;
    })
    .filter((item): item is { key: MatchKey; text: string } => item !== null && item.text !== null)
    .sort((a, b) => matchOrder.indexOf(a.key) - matchOrder.indexOf(b.key));
  return items.length > 0 ? findWorkersMessages(lang).matchedOn(items.map(({ text }) => text).join(", ")) : null;
}

export function resultCountText(count: number, more: boolean, lang: Locale): string {
  const t = findWorkersMessages(lang);
  if (count === 0) return t.noWorkersFound;
  return more ? t.workersShown(count) : t.workersFound(count);
}

export type DirectContact = "allowed" | "partner_required" | "blocked";
