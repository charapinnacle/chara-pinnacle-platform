import type { ReferenceItem } from "@/lib/dal/reference";

export function toOptions(items: readonly ReferenceItem[]) {
  return items.map(({ code, name, synonyms }) => ({ value: code, label: name, keywords: synonyms?.join(" ") }));
}
