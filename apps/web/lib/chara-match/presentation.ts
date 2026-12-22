import * as z from "zod";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { insightsMatchMessages } from "@/lib/i18n/messages/company/insights-match";

// The kinds of match of a run (ARCHITECTURE.md section 9.3), as chara_match_results names them, with the tab each has.
export const matchKinds = ["worker", "recruitment_partner", "staffing_partner"] as const;
export type MatchKind = (typeof matchKinds)[number];

// The address names a kind by a short word.
export const matchViews: Record<string, MatchKind> = { workers: "worker", recruitment: "recruitment_partner", staffing: "staffing_partner" };
export const matchViewOf: Record<MatchKind, string> = { worker: "workers", recruitment_partner: "recruitment", staffing_partner: "staffing" };

// One contribution of a rule to a match, as chara_match stores it.
export const reasonSchema = z.object({ rule: z.string(), points: z.number().int(), detail: z.string() });
export type MatchReason = z.infer<typeof reasonSchema>;

export type MatchNames = {
  countries: Record<string, string>;
  occupations: Record<string, string>;
  industries: Record<string, string>;
};

function countryNames(codes: string, names: MatchNames): string {
  return codes
    .split(",")
    .map((code) => names.countries[code] ?? code)
    .join(", ");
}

// "Why this match": one sentence per rule that contributed, in the words of the profile it was read from. A rule the page
// does not know yet is shown by its key, so a new rule is never hidden.
export function reasonText(reason: MatchReason, kind: MatchKind, names: MatchNames, lang: Locale): string {
  const t = insightsMatchMessages(lang).reasons;
  const { rule, detail } = reason;
  const occupation = names.occupations[detail] ?? detail;
  switch (rule) {
    case "occupation":
      return kind === "worker" ? t.worksAs(occupation) : t.supplies(occupation);
    case "work_authorization":
      return t.mayWorkIn(countryNames(detail, names));
    case "preferred_country":
      return t.wantsToWorkIn(countryNames(detail, names));
    case "serves_destination":
      return t.serves(countryNames(detail, names));
    case "sources_from":
      return t.sourcesFrom(countryNames(detail, names));
    case "industry":
      return t.worksIn(names.industries[detail] ?? detail);
    case "availability":
      if (kind !== "worker") return t.workforceByStart(detail);
      return detail === "now" ? t.availableNow : t.availableFrom(formatDate(detail, lang));
    default:
      return rule.replaceAll("_", " ");
  }
}

export function pointsText(points: number, lang: Locale): string {
  return insightsMatchMessages(lang).points(points);
}

export type MatchSummary = {
  matchingWorkers: number | null;
  workersFewerThan: number | null;
  recruitmentPartners: number;
  staffingPartners: number;
  availableWorkforce: string;
  sourceCountries: { code: string; name: string }[];
};

// The worker count as the summary says it: a count below k only as "fewer than k" (section 9.4).
export function matchingWorkersText(summary: Pick<MatchSummary, "matchingWorkers" | "workersFewerThan">, lang: Locale): string {
  const t = insightsMatchMessages(lang);
  return summary.matchingWorkers === null ? t.fewerMatchingWorkers(summary.workersFewerThan ?? 5) : t.matchingWorkers(summary.matchingWorkers);
}

export function partnersText(count: number, kind: "recruitment" | "staffing", lang: Locale): string {
  const t = insightsMatchMessages(lang);
  return kind === "recruitment" ? t.recruitmentPartners(count) : t.staffingPartners(count);
}
