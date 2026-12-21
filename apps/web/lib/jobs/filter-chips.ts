import type { Locale } from "@/lib/i18n/locale";
import { jobFieldMessages } from "@/lib/i18n/messages/public/jobs-fields";
import { jobSearchMessages } from "@/lib/i18n/messages/public/jobs-search";
import { searchPath, type JobSearchFilters } from "@/lib/jobs/search-params";

export type FilterChip = { name: string; label: string; href: string };

type Names = {
  countries: ReadonlyMap<string, string>;
  occupations: ReadonlyMap<string, string>;
  industries: ReadonlyMap<string, string>;
};

// One chip per filter that is set, each with the address of the same search without it: the minimum salary, its currency
// and its pay period go together, and the page cursor never stays. The names are those of the page's language.
export function filterChips(lang: Locale, filters: JobSearchFilters, names: Names): FilterChip[] {
  const t = jobSearchMessages(lang).chips;
  const fields = jobFieldMessages(lang);
  const chips: FilterChip[] = [];
  const add = (name: keyof JobSearchFilters, label: string, ...removed: (keyof JobSearchFilters)[]) => {
    const dropped = Object.fromEntries([name, ...removed].map((key) => [key, undefined]));
    chips.push({ name, label, href: searchPath(lang, { ...filters, ...dropped, cursor: undefined }) });
  };

  if (filters.q) add("q", t.keyword(filters.q));
  if (filters.country) add("country", t.country(names.countries.get(filters.country) ?? filters.country));
  if (filters.city) add("city", t.city(filters.city));
  if (filters.employer) add("employer", t.employer(filters.employer));
  if (filters.experience !== undefined) add("experience", t.experience(filters.experience));
  if (filters.occupation) add("occupation", t.occupation(names.occupations.get(filters.occupation) ?? filters.occupation));
  if (filters.industry) add("industry", t.industry(names.industries.get(filters.industry) ?? filters.industry));
  if (filters.employment_type) add("employment_type", t.employmentType(fields.employmentTypes[filters.employment_type]));
  if (filters.recruitment) add("recruitment", t.recruitment(fields.recruitment[filters.recruitment]));
  if (filters.salary_min !== undefined && filters.salary_currency && filters.salary_period) {
    const period = fields.salaryPeriodsInline[filters.salary_period];
    add("salary_min", t.minimumSalary(String(filters.salary_min), filters.salary_currency, period), "salary_currency", "salary_period");
  }
  if (filters.accommodation) add("accommodation", t.accommodation);
  if (filters.visa_support) add("visa_support", t.visaSupport);
  return chips;
}
