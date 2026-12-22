import type { Database } from "@chara-pinnacle/db-types";
import { type Locale } from "@/lib/i18n/locale";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import type { StatusTone } from "@/lib/status-tone";

type RequirementStatus = Database["public"]["Enums"]["requirement_status"];

export const requirementStatusTones: Record<RequirementStatus, StatusTone> = {
  draft: "neutral",
  open: "success",
  paused: "warning",
  closed: "neutral",
  filled: "info",
};

export function isRequirementEditable(status: RequirementStatus): boolean {
  return status !== "closed" && status !== "filled";
}

export function workersText(count: number, lang: Locale): string {
  return requirementLabels(lang).workers(count);
}

export function monthsText(count: number, lang: Locale): string {
  return requirementLabels(lang).months(count);
}

export function yearsText(count: number, lang: Locale): string {
  return requirementLabels(lang).years(count);
}
