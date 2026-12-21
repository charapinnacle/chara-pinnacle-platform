"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { adminRefusal, type AdminResult } from "@/lib/actions/admin-errors";
import { adminClient } from "@/lib/dal/admin";
import { requestPartnerReviewEvidence } from "@/lib/dal/partner-evidence";
import { isReleased } from "@/lib/dal/release";
import { requirePlatformRole } from "@/lib/dal/session";
import { partnerReviewMessages } from "@/lib/i18n/messages/admin/partner-review";
import { partnerReviewsMessages } from "@/lib/i18n/messages/admin/partner-reviews";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { adminPath } from "@/lib/routes";
import { decisionInputSchema, type DecisionInput } from "@/lib/validation/partner-review";
import { fieldErrors } from "@/lib/validation/sign-up";

// Only a Trust & Safety Administrator decides (FR-J4 AC4); the database checks the role, aal2, the open state and that the
// reviewer is not a member of the partner again. Of two simultaneous decisions the second finds the new state.
export async function decidePartner(input: DecisionInput): Promise<AdminResult> {
  const lang = await requestLang();
  const parsed = decisionInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { organizationId, decision, reason, infoStep } = parsed.data;
  await requirePlatformRole(lang, ["trust_safety"]);
  const t = partnerReviewsMessages(lang);
  if (!(await isReleased("release_partner_directories"))) return { message: t.releaseOff };

  const path = adminPath(lang, `partners/${organizationId}`);
  const { error } = await (await adminClient()).rpc("admin_decide_partner", {
    p_org: organizationId,
    p_decision: decision,
    p_reason: reason,
    p_info_step: infoStep ?? undefined,
  });
  if (error) {
    return adminRefusal(error, path, {
      CHARA_INVALID_TRANSITION: { message: t.decidedElsewhere },
      "CHARA_FORBIDDEN:own_organization": { message: t.ownOrganization },
      "CHARA_FORBIDDEN:release_off": { message: t.releaseOff },
      "CHARA_INVALID_INPUT:reason": { errors: { reason: t.reasonLength } },
      "CHARA_INVALID_INPUT:info_step": { errors: { infoStep: partnerReviewMessages(lang).chooseStep } },
    });
  }
  revalidatePath(adminPath(lang, "partners"));
  revalidatePath(path);
  return { done: true };
}

// A 60-second link to the evidence of a licence, for the two reviewer roles; the database logs the opening.
export async function openPartnerEvidence(licenceId: string): Promise<{ message?: string; url?: string }> {
  const lang = await requestLang();
  const failed = errorMessages(lang).genericFailure;
  const id = z.uuid().safeParse(licenceId);
  if (!id.success) return { message: failed };
  await requirePlatformRole(lang, ["trust_safety", "verification_reviewer"]);
  const t = partnerReviewsMessages(lang);
  const link = await requestPartnerReviewEvidence(id.data);
  if ("url" in link) return { url: link.url };
  if (link.refusal === "not_scanned") return { message: t.notScanned };
  if (link.refusal === "unavailable") return { message: t.unavailable };
  if (link.refusal === "rate_limited") return { message: t.evidenceRateLimited };
  return { message: failed };
}
