import "server-only";
import * as z from "zod";
import { createClient } from "@/lib/supabase/server";

// The cards among cardIds whose full profile the organisation may open (the worker made it visible and the
// direct-hiring rule allows direct contact).
export async function fullProfileCards(organizationId: string, cardIds: readonly string[]): Promise<Set<string>> {
  if (cardIds.length === 0) return new Set();
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("full_profile_cards", { p_org: organizationId, p_cards: [...cardIds] });
  if (error) throw new Error("The full profiles could not be checked", { cause: error });
  return new Set(z.array(z.string()).parse(data));
}

const profileSchema = z.object({
  card_id: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  headline: z.string().nullable(),
  current_city: z.string().nullable(),
  current_country: z.string(),
  occupation: z.string().nullable(),
  years_experience: z.number().nullable(),
  availability: z.enum(["now", "from_date", "unavailable"]).nullable(),
  available_from: z.string().nullable(),
  skills: z.array(z.string()),
  languages: z.array(z.object({ code: z.string(), level: z.string() })),
  employment_history: z.array(
    z.object({
      role: z.string(),
      employer_name: z.string().nullable(),
      country_code: z.string(),
      from_month: z.string(),
      to_month: z.string().nullable(),
    }),
  ),
  training: z.array(z.object({ course: z.string(), provider: z.string().nullable(), year_completed: z.number() })),
  education: z
    .array(
      z.object({
        institution: z.string(),
        qualification: z.string(),
        field_of_study: z.string().nullable(),
        start_year: z.number().nullable(),
        end_year: z.number().nullable(),
      }),
    )
    .default([]),
  preferred_countries: z.array(z.string()),
  work_authorizations: z.array(z.object({ country: z.string(), expires_on: z.string().nullable() })),
  documents: z.array(z.object({ id: z.string(), title: z.string(), type: z.enum(["cv", "certificate"]), size_bytes: z.number() })),
});

export type WorkerFullProfile = z.output<typeof profileSchema>;
export type FullProfileResult =
  | { state: "ok"; profile: WorkerFullProfile }
  | { state: "not_found" }
  | { state: "refused"; reason: string };

// Each call is written to the worker's access log by the database.
export async function getWorkerFullProfile(organizationId: string, cardId: string): Promise<FullProfileResult> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_worker_full_profile", { p_org: organizationId, p_card: cardId });
  if (error) {
    if (error.code === "P0002") return { state: "not_found" };
    if (error.message === "CHARA_FEATURE_NOT_IN_PLAN") return { state: "refused", reason: "plan" };
    if (error.message === "CHARA_RATE_LIMITED") return { state: "refused", reason: "rate_limited" };
    if (error.message === "CHARA_FORBIDDEN") return { state: "refused", reason: error.details ?? "forbidden" };
    throw new Error("The full profile could not be loaded", { cause: error });
  }
  return { state: "ok", profile: profileSchema.parse(data) };
}
