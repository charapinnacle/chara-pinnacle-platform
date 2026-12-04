import { serviceClient } from "../_shared/supabase.ts";
import { cloudmersiveScan } from "./cloudmersive.ts";
import { handleScanDocument } from "./handler.ts";

const client = serviceClient(Deno.env);
const sharedSecret = Deno.env.get("EDGE_SHARED_SECRET") ?? "";

// The virus scan runs once CLOUDMERSIVE_API_KEY is set; until then files get the type check only.
const apiKey = Deno.env.get("CLOUDMERSIVE_API_KEY");
const virusScan = apiKey
  ? cloudmersiveScan(apiKey, fetch, Deno.env.get("CLOUDMERSIVE_BASE_URL") || undefined)
  : undefined;

Deno.serve((req) => handleScanDocument(req, { client, sharedSecret, fetch, virusScan }));
