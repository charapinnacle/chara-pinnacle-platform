"use server";

import * as z from "zod";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { connectionRefusalMessages } from "@/lib/i18n/messages/network/connections-refusals";
import { requestLang } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";

type ConnectionResult = { message?: string };

const idSchema = z.uuid();

// Saves or unsaves a partner for the employer organizationId (FR-L4 AC1, AC9). The state is set, not toggled, so a
// press that arrives twice changes nothing; the database checks the membership, the partner and the release again.
export async function setSavedPartner(partnerId: string, organizationId: string, saved: boolean): Promise<ConnectionResult> {
  const lang = await requestLang();
  const t = connectionRefusalMessages(lang);
  const partner = idSchema.safeParse(partnerId);
  const organization = idSchema.safeParse(organizationId);
  if (!partner.success || !organization.success || typeof saved !== "boolean") return { message: errorMessages(lang).genericFailure };
  if (!(await isReleased("release_partner_directories"))) return { message: t.savingOff };
  await requireUser(lang);

  const supabase = await createClient();
  const { error } = await supabase.rpc("toggle_saved_partner", {
    p_partner: partner.data,
    p_org: organization.data,
    p_saved: saved,
  });
  if (!error) return {};
  if (error.message === "CHARA_NOT_FOUND") return { message: t.partnerCannotBeSaved };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.savingOff };
  if (error.message === "CHARA_FORBIDDEN") return { message: t.onlyEmployersSave };
  return { message: faultMessage(logFault("Saved partner change", error), lang) };
}

// Follows or unfollows a company for the signed-in user (FR-L4 AC4, AC9; FR-K5 AC7), set rather than toggled.
export async function setFollowing(organizationId: string, following: boolean): Promise<ConnectionResult> {
  const lang = await requestLang();
  const t = connectionRefusalMessages(lang);
  const organization = idSchema.safeParse(organizationId);
  if (!organization.success || typeof following !== "boolean") return { message: errorMessages(lang).genericFailure };
  if (!(await isReleased("release_partner_directories"))) return { message: t.savingOff };
  await requireUser(lang);

  const supabase = await createClient();
  const { error } = await supabase.rpc("toggle_follow", { p_org: organization.data, p_following: following });
  if (!error) return {};
  if (error.message === "CHARA_NOT_FOUND") return { message: t.companyCannotBeFollowed };
  if (error.details === "own_organization") return { message: t.ownCompany };
  if (error.details === "employer_follows_employer") return { message: t.employerFollowsEmployer };
  if (error.details === "account_suspended") return { message: t.accountSuspended };
  if (error.details === "account_kind_required") return { message: t.accountKindRequired };
  if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return { message: t.savingOff };
  return { message: faultMessage(logFault("Follow change", error), lang) };
}
