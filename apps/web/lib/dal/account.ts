import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { CurrentUser } from "@/lib/dal/session";

// The name the person shows as in the account menu and on Settings: a candidate's name from the passport, a company
// user's display name; null when there is none yet (the menu then falls back to the email address).
export async function getAccountName(user: Pick<CurrentUser, "id" | "accountKind">): Promise<string | null> {
  const supabase = await createClient();
  if (user.accountKind === "worker") {
    const { data } = await supabase.from("worker_profiles").select("first_name, last_name").eq("user_id", user.id).maybeSingle();
    return data ? `${data.first_name} ${data.last_name}` : null;
  }
  const { data } = await supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle();
  return data?.display_name ?? null;
}
