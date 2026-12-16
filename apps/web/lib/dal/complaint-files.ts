import "server-only";
import * as z from "zod";
import { env } from "@/lib/env";
import { serverEnv } from "@/lib/env.server";
import { createClient } from "@/lib/supabase/server";

export type ComplaintFileLink = { url: string } | { refusal: "unavailable" | "not_scanned" | "failed" };

const linkSchema = z.object({ url: z.url({ protocol: /^https?$/ }) });

// A 60-second download link to a file a complainant sent with a complaint, for Trust & Safety or the Platform
// Administrator at aal2: the broker runs complaint_file_access_grant with the staff member's own token, which logs the
// opening, and signs the link. This is the only purpose it sends: no candidate document is a complaint file (FR-F3).
export async function requestComplaintFile(fileId: string): Promise<ComplaintFileLink> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getSession();
  if (!data.session) return { refusal: "failed" };
  const endpoint = serverEnv().DOCUMENT_URL_ENDPOINT ?? `${env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/document-url`;
  let response: Response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { authorization: `Bearer ${data.session.access_token}`, "content-type": "application/json" },
      body: JSON.stringify({ complaintFileId: fileId, purpose: "complaint_file" }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    return { refusal: "failed" };
  }
  if (response.status === 403 || response.status === 404) return { refusal: "unavailable" };
  if (response.status === 409) return { refusal: "not_scanned" };
  const parsed = response.ok ? linkSchema.safeParse(await response.json().catch(() => null)) : null;
  return parsed?.success ? parsed.data : { refusal: "failed" };
}
