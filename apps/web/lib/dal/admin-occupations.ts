import "server-only";
import { adminClient } from "@/lib/dal/admin";
import { readAll, type OccupationItem } from "@/lib/dal/reference";

// Read each time, not from the cached list of the forms, so an edit never starts from stale words.
export async function listOccupationsForAdmin(): Promise<OccupationItem[]> {
  const supabase = await adminClient();
  return readAll("occupations", (from) =>
    supabase.from("occupations").select("code, label, synonyms", { count: "exact" }).order("label").order("code").range(from, from + 99),
  );
}
