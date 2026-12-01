import "server-only";
import { createClient } from "@/lib/supabase/server";

// The logos of the organisations a page shows, by id, for anyone (organization_logos): an organisation without a logo,
// suspended or hidden by moderation is left out. A failed read shows no logos rather than failing the page.
export async function getOrganizationLogos(ids: readonly string[]): Promise<Map<string, string>> {
  const unique = [...new Set(ids)].slice(0, 100);
  if (unique.length === 0) return new Map();
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("organization_logos", { p_ids: unique });
  if (error) {
    console.error("The logos could not be loaded", { code: error.code, message: error.message });
    return new Map();
  }
  return new Map(data.map(({ id, logo_path }) => [id, logo_path]));
}

// The organisation's own logo, for its owner and admins on the company profile, whatever moderation decided.
export async function getOwnLogoPath(organizationId: string): Promise<string | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("organizations").select("logo_path").eq("id", organizationId).maybeSingle();
  if (error) throw new Error("The logo could not be loaded", { cause: error });
  return data?.logo_path ?? null;
}

// The logo of the organisation at a public address (organization_logo), under the same conditions.
export async function getOrganizationLogoBySlug(slug: string): Promise<string | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("organization_logo", { p_slug: slug });
  if (error) {
    console.error("The logo could not be loaded", { code: error.code, message: error.message });
    return null;
  }
  return data ?? null;
}
