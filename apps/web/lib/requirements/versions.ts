import { formatCount, formatDate } from "@/lib/i18n/format";
import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { requirementChangeFieldTexts } from "@/lib/i18n/messages/network/requirement-change-fields";
import { requirementDetailTexts } from "@/lib/i18n/messages/network/requirement-details";
import { requirementLabels } from "@/lib/i18n/messages/network/requirement-labels";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { changedFieldsText, changeFields, type RequirementChangeField } from "@/lib/requirements/change-fields";
import { monthsText, workersText, yearsText } from "@/lib/requirements/presentation";

// One saved edit of a published requirement as the history shows it (FR-M2 step Edit): the version, when, the fields
// in the order of the form with their old and new values as stored, and who saved it (employer view only).
export type RequirementVersion = {
  version: number;
  createdAt: string;
  fields: RequirementChangeField[];
  oldValues: Record<string, unknown>;
  newValues: Record<string, unknown>;
  changedBy?: { member: boolean; name: string | null };
};

export type ChangeNames = { countries: ReadonlyMap<string, string>; industries: ReadonlyMap<string, string> };

export type ChangeLine = { field: RequirementChangeField; label: string; before: string; after: string };

// The changed fields in the language of the page: "Title, Number of workers and Occupations".
export function changedFieldsIn(value: unknown, lang: Locale): string | undefined {
  return changedFieldsText(value, requirementChangeFieldTexts(lang), intlLocale(lang));
}

function asNumber(value: unknown): number | null {
  const number = typeof value === "number" ? value : typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
  return Number.isFinite(number) ? number : null;
}

// A stored value of one field in words, as the requirement page writes it; a missing or unknown value is "Not stated".
export function changeValueText(field: RequirementChangeField, value: unknown, names: ChangeNames, lang: Locale): string {
  const { notStated, yes, no } = requirementDetailTexts(lang).view;
  const none = requirementDetailTexts(lang).history.none;
  const fields = jobFieldMessages(lang);

  function label<T extends string>(labels: Record<T, string>, item: unknown): string {
    return typeof item === "string" && Object.hasOwn(labels, item) ? labels[item as T] : notStated;
  }

  function asDate(item: unknown): string {
    return typeof item === "string" && /^\d{4}-\d{2}-\d{2}/.test(item) && !Number.isNaN(Date.parse(item)) ? formatDate(item, lang) : notStated;
  }

  function occupationsText(item: unknown): string {
    if (!Array.isArray(item)) return notStated;
    const lines = item
      .map((entry: unknown) => {
        if (typeof entry !== "object" || entry === null) return null;
        const { code, name, quantity } = entry as Record<string, unknown>;
        const count = asNumber(quantity);
        const title = [code, name].filter((part): part is string => typeof part === "string" && part !== "").join(" · ");
        return title ? `${title}: ${count === null ? notStated : workersText(count, lang)}` : null;
      })
      .filter((line): line is string => line !== null);
    return lines.length > 0 ? lines.join("; ") : notStated;
  }

  if (value === null || value === undefined) return field === "countries" ? none : notStated;
  switch (field) {
    case "workers_needed": {
      const count = asNumber(value);
      return count === null ? notStated : workersText(count, lang);
    }
    case "occupations":
      return occupationsText(value);
    case "country_code":
      return typeof value === "string" ? (names.countries.get(value) ?? value) : notStated;
    case "countries":
      return Array.isArray(value) && value.length > 0
        ? value.map((code: unknown) => (typeof code === "string" ? (names.countries.get(code) ?? code) : notStated)).join(", ")
        : none;
    case "industry_code":
      return typeof value === "string" ? (names.industries.get(value) ?? value) : notStated;
    case "experience_years": {
      const count = asNumber(value);
      return count === null ? notStated : yearsText(count, lang);
    }
    case "duration_months": {
      const count = asNumber(value);
      return count === null ? notStated : monthsText(count, lang);
    }
    case "start_date":
    case "closes_on":
      return asDate(value);
    case "employment_type":
      return label(fields.employmentTypes, value);
    case "salary_period":
      return label(fields.salaryPeriods, value);
    case "recruitment_preference":
      return label(fields.recruitment, value);
    case "partner_need":
      return label(requirementLabels(lang).partnerNeeds, value);
    case "salary_min":
    case "salary_max": {
      const amount = asNumber(value);
      return amount === null ? notStated : new Intl.NumberFormat(intlLocale(lang), { maximumFractionDigits: 2 }).format(amount);
    }
    case "accommodation":
    case "work_permit_support":
    case "visa_support":
      return typeof value === "boolean" ? (value ? yes : no) : notStated;
    default:
      return typeof value === "string" && value.trim() !== "" ? value : typeof value === "number" ? formatCount(value, lang) : notStated;
  }
}

// The lines of one version: each changed field with its old and new value in words.
export function changeLines(
  version: Pick<RequirementVersion, "fields" | "oldValues" | "newValues">,
  names: ChangeNames,
  lang: Locale,
): ChangeLine[] {
  const labels = requirementChangeFieldTexts(lang);
  return version.fields.map((field) => ({
    field,
    label: labels[field],
    before: changeValueText(field, version.oldValues[field], names, lang),
    after: changeValueText(field, version.newValues[field], names, lang),
  }));
}

// Who saved a version, for the employer: the member's name, a member without one, or an erased account.
export function changedByText(changedBy: RequirementVersion["changedBy"], lang: Locale): string | null {
  if (!changedBy) return null;
  const t = requirementDetailTexts(lang).history;
  if (!changedBy.member) return t.formerMember;
  return changedBy.name ?? t.companyMember;
}

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

type VersionRow = {
  version: number;
  created_at: string;
  changed_fields: string[];
  old_values: unknown;
  new_values: unknown;
  changed_by_member?: boolean;
  changed_by_name?: string | null;
};

// A row of list_requirement_versions or list_invitation_changes; a field the page does not know is left out.
export function toRequirementVersion(row: VersionRow): RequirementVersion {
  return {
    version: row.version,
    createdAt: row.created_at,
    fields: changeFields(row.changed_fields),
    oldValues: asRecord(row.old_values),
    newValues: asRecord(row.new_values),
    ...(row.changed_by_member === undefined
      ? {}
      : { changedBy: { member: row.changed_by_member, name: row.changed_by_name ?? null } }),
  };
}
