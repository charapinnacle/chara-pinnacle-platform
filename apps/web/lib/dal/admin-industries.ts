import "server-only";
import { adminClient, failure } from "@/lib/dal/admin";
import type { AdminIndustry } from "@/lib/validation/industries";

// Read each time, not from the cached list of the forms, so a change shows at once.
export async function listIndustriesForAdmin(): Promise<AdminIndustry[]> {
  const { data, error } = await (await adminClient()).from("industries").select("code, name, synonyms").order("name");
  if (error) throw failure("The industries", error);
  return data;
}

// The RPC asks for a Platform Administrator at aal2 itself.
export async function listIndustryOther(): Promise<{ name: string; companies: number }[]> {
  const { data, error } = await (await adminClient()).rpc("admin_list_industry_other");
  if (error) throw failure("The industries named under Other", error);
  return data;
}
