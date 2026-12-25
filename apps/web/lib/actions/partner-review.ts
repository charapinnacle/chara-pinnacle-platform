"use server";

import { redirect } from "next/navigation";
import { getPartnerReview } from "@/lib/dal/partner-review";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { partnerReviewMessages } from "@/lib/i18n/messages/admin/partner-review";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { mfaPath, onboardingPath, partnerStepPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { resubmitSchema, type ResubmitInput } from "@/lib/validation/partner-review";
import { slugSchema } from "@/lib/validation/team";

export type SubmitForReviewResult = { message?: string; errors?: Record<string, string> };

// The owner or an admin submits the partner for review from the Ready step (FR-J1 AC10). The organisation comes from the
// slug, checked against the caller's membership and role. The database checks all of it again, two-step verification
// included: a session at aal1 is sent to enter its code and comes back to Ready, which is open at aal1 (AC9). An
// incomplete profile is answered with its first missing field. After a request for information the partner must confirm
// that it changed what staff asked about, or that nothing needs to change (FR-J4 AC7). Onboarding then shows the pending
// state. Refusals are in the language of the page.
export async function submitForReview(
  slug: string,
  input: ResubmitInput = { checked: false },
): Promise<SubmitForReviewResult | undefined> {
  const lang = await requestLang();
  const t = partnerReviewMessages(lang);
  const failed = errorMessages(lang).genericFailure;
  const parsedSlug = slugSchema.safeParse(slug);
  if (!parsedSlug.success) return { message: failed };
  if (!(await isReleased("release_partner_directories"))) return { message: t.registrationClosed };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "admin", {
    mfa: false,
    hideFromOutsiders: true,
    partner: true,
  });
  const review = await getPartnerReview(organization.id);
  if (!resubmitSchema(review?.status === "info_requested", lang).safeParse(input).success) {
    return { errors: { checked: t.resubmitRequired } };
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc("submit_partner_for_review", { p_org: organization.id });
  if (error) {
    const missing: Partial<Record<string, string>> = t.missingFields;
    if (error.message === "CHARA_PROFILE_INCOMPLETE") return { message: missing[error.details] ?? failed };
    if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") {
      redirect(mfaPath(lang, partnerStepPath(lang, "ready")));
    }
    if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_suspended") return { message: t.organizationSuspended };
    if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.registrationClosed };
    // Staff decided meanwhile: onboarding shows the state as it is now.
    if (error.message === "CHARA_INVALID_TRANSITION") redirect(onboardingPath(lang));
    console.error("Submitting for review failed", { code: error.code, message: error.message });
    return { message: failed };
  }
  redirect(onboardingPath(lang));
}
