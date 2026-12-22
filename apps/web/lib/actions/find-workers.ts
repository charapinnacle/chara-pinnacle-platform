"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { findWorkersMessages } from "@/lib/i18n/messages/network/find-workers";
import { requestLang } from "@/lib/i18n/server";
import { findWorkersPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { slugSchema } from "@/lib/validation/team";

type SaveCardResult = { message?: string };

const inputSchema = z.object({
  slug: slugSchema,
  cardId: z.uuid(),
  requirementId: z.uuid().nullable(),
  saved: z.boolean(),
});

// Saves or removes a Find Workers card for the organisation slug, for one of its requirements or for the organisation
// (FR-Q2 AC12). Any member may; toggle_saved_worker_card checks the release, the plan, the card and the requirement again.
export async function setSavedWorkerCard(input: z.input<typeof inputSchema>): Promise<SaveCardResult> {
  const lang = await requestLang();
  const t = findWorkersMessages(lang).actions;
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const { slug, cardId, requirementId, saved } = parsed.data;
  if (!(await isReleased("release_find_workers"))) return { message: t.releaseOff };
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: "either" });

  const supabase = await createClient();
  const { error } = await supabase.rpc("toggle_saved_worker_card", {
    p_org: organization.id,
    p_card: cardId,
    p_saved: saved,
    ...(requirementId ? { p_requirement: requirementId } : {}),
  });
  revalidatePath(findWorkersPath(lang, organization.slug));
  if (!error) return {};
  if (error.message === "CHARA_NOT_FOUND") return { message: t.notVisible };
  if (error.message === "CHARA_INVALID_STATE") return { message: t.requirementClosed };
  if (error.message === "CHARA_FEATURE_NOT_IN_PLAN") return { message: t.notInPlan };
  return { message: faultMessage(logFault("Saved worker card", error), lang) };
}
