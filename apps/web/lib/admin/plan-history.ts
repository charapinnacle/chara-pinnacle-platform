import type { Json } from "@chara-pinnacle/db-types";
import type { Locale } from "@/lib/i18n/locale";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";
import { planMessages } from "@/lib/i18n/messages/admin/plans";
import { limitText } from "@/lib/validation/plan-editor";

type HistoryValues = { from: string; to: string };

type HistoryEntry = { table: string; operation: string; before: Json; after: Json };

function record(value: Json): Record<string, Json | undefined> | null {
  return value && typeof value === "object" && !Array.isArray(value) ? value : null;
}

function columnText(column: string, value: Json | undefined, lang: Locale): string {
  const t = planMessages(lang);
  const page = planPageMessages(lang);
  if (value === undefined) return page.notSet;
  if (column === "is_public") return value ? t.public : t.notPublic;
  if (column === "contact_sales") return value ? t.yes : t.no;
  if (column === "limit_value") return typeof value === "number" || value === null ? limitText(value, lang) : String(value);
  return value === null ? page.none : String(value);
}

// The old and new value of a plan history row as the console shows them (FR-R2 AC11): a limit as a number or Unlimited,
// a feature as On or Off, a changed plan column by its value (several columns by name and value).
export function historyValues({ table, operation, before, after }: HistoryEntry, lang: Locale): HistoryValues {
  const t = planMessages(lang);
  const page = planPageMessages(lang);
  if (table === "plan_features") {
    return operation === "delete" ? { from: t.on, to: t.off } : { from: t.off, to: t.on };
  }
  const old = record(before);
  const next = record(after);
  if (table === "plan_limits") {
    return {
      from: old ? columnText("limit_value", old.limit_value, lang) : page.notSet,
      to: next ? columnText("limit_value", next.limit_value, lang) : page.removed,
    };
  }
  const columns = Object.keys(operation === "update" ? (next ?? {}) : {});
  if (columns.length === 0) return { from: old ? page.existingRow : page.none, to: next ? page.created : page.removed };
  const describe = (row: Record<string, Json | undefined> | null) =>
    columns.length === 1
      ? columnText(columns[0], row?.[columns[0]], lang)
      : columns.map((column) => `${column}: ${columnText(column, row?.[column], lang)}`).join(", ");
  return { from: describe(old), to: describe(next) };
}
