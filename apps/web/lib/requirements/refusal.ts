import { limitRefusalMessage } from "@/lib/billing/limits";
import type { Locale } from "@/lib/i18n/locale";
import { requirementRefusalTexts } from "@/lib/i18n/messages/network/requirement-refusals";
import { requirementValidation } from "@/lib/i18n/messages/network/requirement-validation";
import { ACTIVE_REQUIREMENTS, MULTI_COUNTRY_FEATURE } from "@/lib/requirements/limits";
import type { RequirementFormInput } from "@/lib/validation/requirement";

type RefusalError = { code?: string; message: string; details?: string | null };

type FieldPath = keyof RequirementFormInput | "occupations.root" | "destinations.root";

// A refusal of the plan (FR-M4 AC12): the limit of open requirements, which the page answers with the upgrade prompt and
// the usage, or the feature of several destinations, which it answers with the plan that has it.
type PlanRefusal = { kind: "limit" } | { kind: "feature" };

export type RequirementRefusal =
  | { kind: "field"; field: FieldPath; message: string }
  | { kind: "message"; message: string }
  | { kind: "fault" }
  | { kind: "feature" };

// The refusals every action on a workforce requirement shares (who may act, a stale or final requirement, moderation), in
// the language of the request.
export function requirementRefusalMessages(lang: Locale) {
  return requirementRefusalTexts(lang).requirement;
}

// A requirement hidden by moderation is out of its employer's hands until a decision restores it (V57).
function isHidden(error: RefusalError): boolean {
  return error.message === "CHARA_INVALID_STATE" && error.details === "hidden";
}

// save_requirement names the refused field in its detail; the checks and foreign keys of the tables are named by their
// constraint.
function invalidDetail(lang: Locale): Record<string, [FieldPath, string]> {
  const t = requirementRefusalTexts(lang).fields;
  const prohibited = requirementValidation(lang).prohibitedCriterion;
  return {
    start_date: ["startDate", t.startDateRange],
    occupations: ["occupations.root", t.occupationsRange],
    occupation_quantities: ["occupations.root", t.quantitiesTotal],
    "prohibited_criterion:title": ["title", prohibited],
    "prohibited_criterion:skills": ["skills", prohibited],
    "prohibited_criterion:city_region": ["cityRegion", prohibited],
    countries: ["destinations.root", t.destinationsRange],
  };
}

function fieldByConstraint(lang: Locale): Record<string, [FieldPath, string]> {
  const t = requirementRefusalTexts(lang).fields;
  return {
    workforce_requirements_title_check: ["title", t.checkValue],
    workforce_requirements_workers_needed_check: ["workersNeeded", t.checkValue],
    workforce_requirements_city_region_check: ["cityRegion", t.checkValue],
    workforce_requirements_skills_check: ["skills", t.checkValue],
    workforce_requirements_experience_years_check: ["experienceYears", t.checkValue],
    workforce_requirements_duration_months_check: ["durationMonths", t.checkValue],
    workforce_requirements_salary_min_check: ["salaryMin", t.checkValue],
    workforce_requirements_salary_max_check: ["salaryMax", t.checkValue],
    workforce_requirements_salary_order: ["salaryMin", t.salaryOrder],
    workforce_requirements_salary_terms: ["salaryCurrency", t.salaryTerms],
    workforce_requirements_country_code_fkey: ["country", t.selectCountry],
    workforce_requirements_industry_code_fkey: ["industry", t.selectIndustry],
    workforce_requirements_salary_currency_fkey: ["salaryCurrency", t.selectCurrency],
    requirement_occupations_occupation_id_fkey: ["occupations.root", t.selectEachOccupation],
    requirement_occupations_quantity_check: ["occupations.root", t.wholeNumberEach],
    requirement_countries_country_code_fkey: ["destinations.root", t.selectEachDestination],
  };
}

// What the form shows for a refusal of save_requirement: a field error, a message for the form, or a fault the caller
// logs with a reference. No SQL text or detail of an unexpected error reaches the screen.
export function requirementRefusal(error: RefusalError, lang: Locale): RequirementRefusal {
  if (error.message === "CHARA_FEATURE_NOT_IN_PLAN" && error.details === MULTI_COUNTRY_FEATURE) return { kind: "feature" };
  const detail = error.message === "CHARA_INVALID_INPUT" && error.details ? invalidDetail(lang)[error.details] : undefined;
  if (detail) {
    const [field, message] = detail;
    return { kind: "field", field, message };
  }
  const constraint = /constraint "([^"]+)"/.exec(error.message)?.[1];
  const known = constraint ? fieldByConstraint(lang)[constraint] : undefined;
  if (known) return { kind: "field", field: known[0], message: known[1] };
  const messages = requirementRefusalMessages(lang);
  if (error.message === "CHARA_FORBIDDEN") {
    if (error.details === "release_off") return { kind: "message", message: messages.releaseOff };
    if (error.details === "organization_suspended") return { kind: "message", message: messages.suspended };
    return { kind: "message", message: messages.notAllowed };
  }
  if (error.code === "42501") return { kind: "message", message: messages.notAllowed };
  if (error.code === "P0002") return { kind: "message", message: messages.notFound };
  if (isHidden(error)) return { kind: "message", message: messages.hidden };
  if (error.message === "CHARA_INVALID_STATE") return { kind: "message", message: messages.final };
  if (error.message === "CHARA_CONFLICT" && error.details === "stale") return { kind: "message", message: messages.stale };
  if (error.message === "CHARA_RATE_LIMITED") return { kind: "message", message: messages.tooManyChanges };
  return { kind: "fault" };
}

// What the status actions show for a refusal of publish_requirement, set_requirement_status or extend_requirement: a
// message for the toast or the dialog, or a fault the caller logs. The refusals they share with save_requirement (who
// may act, a stale version, the quota) read as they do there.
export function lifecycleRefusal(error: RefusalError, lang: Locale): { kind: "message"; message: string } | { kind: "fault" } | PlanRefusal {
  if (error.message === "CHARA_LIMIT_REACHED") {
    return error.details === ACTIVE_REQUIREMENTS ? { kind: "limit" } : { kind: "message", message: limitRefusalMessage(null, "employer", lang) };
  }
  const lifecycle = requirementRefusalTexts(lang).lifecycle;
  const messages = requirementRefusalMessages(lang);
  if (error.message === "CHARA_INVALID_TRANSITION") return { kind: "message", message: lifecycle.notPossible };
  if (isHidden(error)) return { kind: "message", message: messages.hidden };
  if (error.message === "CHARA_INVALID_STATE") {
    if (error.details === "closes_on_passed") return { kind: "message", message: lifecycle.closesOnPassed };
    if (error.details === "extension_limit") return { kind: "message", message: lifecycle.extensionLimit };
    if (error.details === "draft") return { kind: "message", message: lifecycle.notPossible };
    return { kind: "message", message: messages.final };
  }
  if (error.message === "CHARA_INVALID_INPUT") {
    if (error.details === "start_date") return { kind: "message", message: lifecycle.startDatePassed };
    if (error.details === "occupation_quantities") return { kind: "message", message: lifecycle.quantities };
    return { kind: "fault" };
  }
  const refusal = requirementRefusal(error, lang);
  return refusal.kind === "message" || refusal.kind === "feature" ? refusal : { kind: "fault" };
}

// What the vacancies action shows for a refusal of create_vacancies_from_requirement: a requirement that is no longer
// open, or a refusal it shares with the other actions (who may act, a stale version, the quota).
export function vacanciesRefusal(error: RefusalError, lang: Locale): { kind: "message"; message: string } | { kind: "fault" } {
  if (isHidden(error)) return { kind: "message", message: requirementRefusalMessages(lang).hidden };
  if (error.message === "CHARA_INVALID_STATE") return { kind: "message", message: requirementRefusalTexts(lang).vacancies.notOpen };
  const refusal = requirementRefusal(error, lang);
  return refusal.kind === "message" ? refusal : { kind: "fault" };
}
