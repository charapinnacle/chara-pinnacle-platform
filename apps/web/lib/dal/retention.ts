import "server-only";
import { adminClient, failure } from "@/lib/dal/admin";
import type { Locale } from "@/lib/i18n/locale";
import { retentionPolicyMessages } from "@/lib/i18n/messages/admin/retention-policies";
import type { RetentionPolicy } from "@/lib/validation/retention";

// The retention periods of the editor (FR-S3 AC10), named in the page's language. English reads the row itself, which a
// migration may reword; a period without a translation keeps the row's label and description too. The RPC asks for a
// Platform Administrator at aal2 itself.
export async function listRetentionPolicies(lang: Locale): Promise<RetentionPolicy[]> {
  const { data, error } = await (await adminClient()).rpc("admin_list_retention_policies");
  if (error) throw failure("The retention periods", error);
  const policies: Readonly<Record<string, { label: string; description: string }>> = retentionPolicyMessages(lang);
  return data.map((row) => {
    const text = lang !== "en" && Object.hasOwn(policies, row.entity) ? policies[row.entity] : { label: row.label, description: row.description };
    return { entity: row.entity, label: text.label, description: text.description, days: row.days, editable: row.editable };
  });
}
