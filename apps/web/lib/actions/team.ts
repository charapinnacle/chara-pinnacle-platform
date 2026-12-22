"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import * as z from "zod";
import { notFound, redirect } from "next/navigation";
import { refreshAppShell } from "@/lib/app/refresh-shell";
import { getOrganizationSlug } from "@/lib/dal/organizations";
import { isReleased } from "@/lib/dal/release";
import { getAllowance } from "@/lib/dal/team";
import { requireOrgRole, requireUser } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { orgActionMessages } from "@/lib/i18n/messages/company/org-actions";
import { orgTeamValidationMessages } from "@/lib/i18n/messages/company/org-team-validation";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { forgetInvitation } from "@/lib/invitation-cookie";
import { homePath, mfaPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import {
  inviteInputSchema,
  invitationTokenSchema,
  memberSchema,
  roleChangeSchema,
  slugSchema,
  workerCannotJoin,
  type InviteFormInput,
  type MemberRole,
} from "@/lib/validation/team";

type Supabase = Awaited<ReturnType<typeof createClient>>;

export type TeamResult = { message?: string; errors?: FieldErrors };
export type InviteResult = TeamResult & {
  limitReached?: { limit: number | null };
  invitation?: { path: string; expiresAt: string };
};

function membersPath(lang: Locale, slug: string): string {
  return `/${lang}/org/${slug}/members`;
}

// Two-step verification can lapse between loading the page and acting on it; the person is sent to confirm it again.
function refusal(error: PostgrestError, slug: string, lang: Locale): TeamResult {
  if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") {
    redirect(mfaPath(lang, membersPath(lang, slug)));
  }
  const known = error.details ? orgActionMessages(lang).teamRefusals[error.details] : undefined;
  if (known) return { message: known };
  console.error("Team action failed", { code: error.code, message: error.message });
  return { message: errorMessages(lang).genericFailure };
}

// The team of an employer, or of a recruitment or staffing company while release 2a is on (FR-J1), as the team page.
async function teamOrganization(slug: string, minRole: MemberRole, lang: Locale) {
  const { organization } = await requireOrgRole(lang, slug, minRole, { partner: "either" });
  if (organization.type !== "employer" && !(await isReleased("release_partner_directories"))) notFound();
  return organization;
}

async function runTeamAction(
  slug: string,
  minRole: MemberRole,
  lang: Locale,
  call: (supabase: Supabase, organizationId: string) => PromiseLike<{ error: PostgrestError | null }>,
): Promise<TeamResult> {
  const organization = await teamOrganization(slug, minRole, lang);
  const { error } = await call(await createClient(), organization.id);
  if (error) return refusal(error, slug, lang);
  revalidatePath(membersPath(lang, slug));
  refreshAppShell();
  return {};
}

async function inviteRefusal(error: PostgrestError, slug: string, organizationId: string, lang: Locale): Promise<InviteResult> {
  if (error.message === "CHARA_LIMIT_REACHED") {
    const allowance = await getAllowance(organizationId).catch(() => null);
    return { limitReached: { limit: allowance?.limit ?? null } };
  }
  const t = orgActionMessages(lang);
  if (error.message === "CHARA_RATE_LIMITED") return { message: t.teamRateLimited };
  if (error.message === "CHARA_CONFLICT") return { errors: { email: t.alreadyMember } };
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "email") {
    return { errors: { email: errorMessages(lang).invalidEmail } };
  }
  return refusal(error, slug, lang);
}

// The token reaches the browser once, in the path of the link; the database keeps only its hash. The page is not
// revalidated here: the dialog showing the link lives in a part of the page that the new invitation changes, and it
// refreshes the page when it is closed.
export async function inviteMember(input: InviteFormInput & { slug: string }): Promise<InviteResult> {
  const lang = await requestLang();
  const parsed = inviteInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { slug, email, role } = parsed.data;
  const organization = await teamOrganization(slug, "admin", lang);

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("invite_member", {
    p_org: organization.id,
    p_email: email,
    p_role: role,
  });
  if (error) return inviteRefusal(error, slug, organization.id, lang);
  const [{ token, expires_at }] = data;
  return { invitation: { path: `/${lang}/invitations/${token}`, expiresAt: expires_at } };
}

export async function changeMemberRole(input: { slug: string; userId: string; role: string }): Promise<TeamResult> {
  const lang = await requestLang();
  const parsed = roleChangeSchema.safeParse(input);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const { slug, userId, role } = parsed.data;
  return runTeamAction(slug, "admin", lang, (supabase, organizationId) =>
    supabase.rpc("change_member_role", { p_org: organizationId, p_user: userId, p_role: role }),
  );
}

export async function removeMember(input: { slug: string; userId: string }): Promise<TeamResult> {
  const lang = await requestLang();
  const parsed = memberSchema.safeParse(input);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const { slug, userId } = parsed.data;
  return runTeamAction(slug, "admin", lang, (supabase, organizationId) =>
    supabase.rpc("remove_member", { p_org: organizationId, p_user: userId }),
  );
}

export async function transferOwnership(input: { slug: string; userId: string }): Promise<TeamResult> {
  const lang = await requestLang();
  const parsed = memberSchema.safeParse(input);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const { slug, userId } = parsed.data;
  return runTeamAction(slug, "owner", lang, (supabase, organizationId) =>
    supabase.rpc("transfer_ownership", { p_org: organizationId, p_new_owner: userId }),
  );
}

export async function cancelOwnershipTransfer(slug: string): Promise<TeamResult> {
  const lang = await requestLang();
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  return runTeamAction(parsed.data, "owner", lang, (supabase, organizationId) =>
    supabase.rpc("cancel_ownership_transfer", { p_org: organizationId }),
  );
}

// The designated person may be a plain member, who is not held at the two-step page by the page guard; the database
// asks for aal2 and refusal() then sends them there.
export async function acceptOwnershipTransfer(slug: string): Promise<TeamResult> {
  const lang = await requestLang();
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  return runTeamAction(parsed.data, "member", lang, (supabase, organizationId) =>
    supabase.rpc("accept_ownership_transfer", { p_org: organizationId }),
  );
}

function invitationRefusal(error: PostgrestError, lang: Locale): string {
  const t = orgActionMessages(lang);
  if (error.message === "CHARA_FORBIDDEN" && error.details === "workers_cannot_join_organizations") {
    return workerCannotJoin("employer", lang);
  }
  if (error.message === "CHARA_FORBIDDEN" && error.details === "email_unconfirmed") return t.emailUnconfirmed;
  if (error.message === "CHARA_FORBIDDEN" && error.details === "organization_type_mismatch") {
    return orgTeamValidationMessages(lang).companyTypeCannotJoin;
  }
  // An invitation to a recruitment or staffing company while release 2a is off is answered as the page shows it.
  if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return t.invitationInvalid;
  if (error.message === "CHARA_CONFLICT") return t.alreadyInTeam;
  if (error.message === "CHARA_INVITATION_INVALID") return t.invitationInvalid;
  console.error("Accept invitation failed", { code: error.code, message: error.message });
  return errorMessages(lang).genericFailure;
}

export async function acceptInvitation(token: string): Promise<{ message: string } | undefined> {
  const lang = await requestLang();
  await requireUser(lang);
  const parsed = invitationTokenSchema.safeParse(token);
  if (!parsed.success) return { message: orgActionMessages(lang).invitationInvalid };

  const supabase = await createClient();
  const { data: organizationId, error } = await supabase.rpc("accept_invitation", { p_token: parsed.data });
  if (error) return { message: invitationRefusal(error, lang) };
  return joined(organizationId, lang);
}

// An invitation listed in the app to a person who already has an account; the database checks it is to their address.
export async function acceptInvitationById(id: string): Promise<{ message: string } | undefined> {
  const lang = await requestLang();
  await requireUser(lang);
  const parsed = z.uuid().safeParse(id);
  if (!parsed.success) return { message: orgActionMessages(lang).invitationInvalid };

  const supabase = await createClient();
  const { data: organizationId, error } = await supabase.rpc("accept_invitation_by_id", { p_invitation: parsed.data });
  if (error) return { message: invitationRefusal(error, lang) };
  return joined(organizationId, lang);
}

async function joined(organizationId: string, lang: Locale): Promise<never> {
  await forgetInvitation();
  refreshAppShell();
  const slug = await getOrganizationSlug(organizationId).catch(() => null);
  redirect(slug ? `/${lang}/org/${slug}` : homePath(lang, "company"));
}
