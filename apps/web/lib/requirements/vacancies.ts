import type { Database } from "@chara-pinnacle/db-types";
import type { Locale } from "@/lib/i18n/locale";
import { requirementVacancyTexts } from "@/lib/i18n/messages/network/requirement-vacancies";

type RequirementStatus = Database["public"]["Enums"]["requirement_status"];

// Only an open requirement is copied into vacancies (create_vacancies_from_requirement): a draft is published first, and
// a paused, closed or filled one is not recruiting.
export function canCreateVacancies(status: RequirementStatus): boolean {
  return status === "open";
}

// The toast after a copy, counting what the database created.
export function createdVacanciesText(count: number, lang: Locale): string {
  return requirementVacancyTexts(lang).created(count);
}

