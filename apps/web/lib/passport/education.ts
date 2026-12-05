// The years of an education entry as the passport and the full profile show them.
export function educationYears({ startYear, endYear }: { startYear: number | null; endYear: number | null }): string | null {
  if (startYear && endYear) return `${startYear} to ${endYear}`;
  if (endYear) return String(endYear);
  if (startYear) return `${startYear} to now`;
  return null;
}
