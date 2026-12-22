"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";
import { limitRefusalMessage, type OrganizationType } from "@/lib/billing/limits";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole, requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { connectionRefusalMessages } from "@/lib/i18n/messages/network/connections-refusals";
import { requestLang } from "@/lib/i18n/server";
import { conversationPath, mfaPath } from "@/lib/routes";
import { safeNextPath } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/server";
import {
  inquiryFormSchema,
  jobInvitationFormSchema,
  workforceRequestFormSchema,
  type InquiryFormInput,
  type JobInvitationFormInput,
  type WorkforceRequestFormInput,
} from "@/lib/validation/connection-actions";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

const idSchema = z.uuid();

// done carries the conversation the action wrote to; existingHref the conversation of an inquiry still waiting (AC2).
export type ConnectionActionResult = { errors?: FieldErrors; message?: string; done?: { href: string }; existingHref?: string };

type DatabaseError = { message: string; details?: string | null };

type Refusal = keyof ReturnType<typeof connectionRefusalMessages>;

const REFUSALS: Record<string, Refusal> = {
  "CHARA_NOT_FOUND:": "notFound",
  "CHARA_FORBIDDEN:employer_only": "employerOnly",
  "CHARA_FORBIDDEN:organization_suspended": "organizationSuspended",
  "CHARA_FORBIDDEN:blocked": "conversationClosed",
  "CHARA_FORBIDDEN:org_suspended": "conversationOrgSuspended",
  "CHARA_FORBIDDEN:context_closed": "conversationClosed",
  "CHARA_FORBIDDEN:direct_hiring_blocked": "directHiringBlocked",
  "CHARA_FORBIDDEN:licensed_partner_required": "licensedPartnerRequired",
  "CHARA_FORBIDDEN:partner_pair_not_allowed": "partnerPairNotAllowed",
  "CHARA_FORBIDDEN:self": "inquiryToSelf",
  "CHARA_FORBIDDEN:not_listed": "notListed",
  "CHARA_FORBIDDEN:": "forbidden",
  "CHARA_FEATURE_NOT_IN_PLAN:connection_actions": "notInPlan",
  "CHARA_RATE_LIMITED:": "rateLimited",
  "CHARA_RATE_LIMITED:partner_invitations_per_day": "partnerInvitationsPerDay",
  "CHARA_CONFLICT:open_invitation": "openInvitation",
  "CHARA_CONFLICT:already_applied": "alreadyApplied",
  "CHARA_JOB_NOT_OPEN:": "jobNotOpen",
  "CHARA_INVALID_INPUT:not_staffing": "notStaffing",
};

// A refusal in words, a limit as the plan's limit; aal2_required sends an owner or admin to two-step verification and back
// to returnTo, as the Message button does.
function refusal(
  lang: Locale,
  error: DatabaseError,
  returnTo: string,
  action: string,
  type: OrganizationType = "employer",
): ConnectionActionResult {
  if (error.details === "aal2_required") redirect(mfaPath(lang, safeNextPath(returnTo)));
  if (error.message === "CHARA_LIMIT_REACHED") return { message: limitRefusalMessage(error.details, type, lang) };
  const known = REFUSALS[`${error.message}:${error.details ?? ""}`] ?? REFUSALS[`${error.message}:`];
  return known ? { message: connectionRefusalMessages(lang)[known] } : { message: faultMessage(logFault(action, error), lang) };
}

// Send inquiry (FR-P2 AC1, AC2; SOP step Send inquiry): any member of the employer slug writes to the partner, and since
// D91 any member of a recruitment or staffing company slug to another partner (send_partner_inquiry, also while release
// 2a is on). A second inquiry while one of the pair waits for an answer is answered with the way to its conversation.
export async function sendInquiry(
  slug: string,
  partnerId: string,
  input: InquiryFormInput,
  returnTo: string,
): Promise<ConnectionActionResult> {
  const lang = await requestLang();
  const t = connectionRefusalMessages(lang);
  const parsedSlug = slugSchema.safeParse(slug);
  const partner = idSchema.safeParse(partnerId);
  if (!parsedSlug.success || !partner.success) return { message: errorMessages(lang).genericFailure };
  const parsed = inquiryFormSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (!(await isReleased("release_messaging"))) return { message: t.messagesOff };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "member", {
    mfa: false,
    hideFromOutsiders: true,
    partner: "either",
  });
  const fromPartner = organization.type !== "employer";
  if (fromPartner && !(await isReleased("release_partner_directories"))) return { message: t.messagesOff };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc(fromPartner ? "send_partner_inquiry" : "send_inquiry", {
    p_org: organization.id,
    p_partner: partner.data,
    p_body: parsed.data.body,
  });
  if (!error) return { done: { href: conversationPath(lang, organization.slug, data) } };
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "p_body") return { errors: { body: t.checkInquiry } };
  if (error.message === "CHARA_CONFLICT") {
    const { data: open } = await supabase.rpc("open_inquiry", { p_org: organization.id, p_partner: partner.data });
    const conversation = open?.[0]?.conversation_id;
    return {
      message: fromPartner ? t.inquiryWaitingBetweenPartners : t.inquiryWaiting,
      ...(conversation ? { existingHref: conversationPath(lang, organization.slug, conversation) } : {}),
    };
  }
  return refusal(lang, error, returnTo, "Sending an inquiry", organization.type);
}

// Request workforce (FR-P2 AC3; SOP step Request workforce): an owner or admin of the employer slug asks a staffing
// partner for workers; the database writes the private draft requirement, the invitation and the typed message.
export async function requestWorkforce(
  slug: string,
  partnerId: string,
  input: WorkforceRequestFormInput,
  returnTo: string,
): Promise<ConnectionActionResult> {
  const lang = await requestLang();
  const t = connectionRefusalMessages(lang);
  const parsedSlug = slugSchema.safeParse(slug);
  const partner = idSchema.safeParse(partnerId);
  if (!parsedSlug.success || !partner.success) return { message: errorMessages(lang).genericFailure };
  const parsed = workforceRequestFormSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const [messaging, jobOrders] = await Promise.all([isReleased("release_messaging"), isReleased("release_job_orders")]);
  if (!messaging || !jobOrders) return { message: t.messagesOff };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "admin", { mfa: false, hideFromOutsiders: true });

  const { data, error } = await (await createClient()).rpc("request_workforce", {
    p_org: organization.id,
    p_partner: partner.data,
    p_occupation: parsed.data.occupation,
    p_quantity: Number(parsed.data.quantity),
    p_destination: parsed.data.destination,
    p_start_date: parsed.data.startDate,
    p_city_region: parsed.data.cityRegion,
    ...(parsed.data.body ? { p_body: parsed.data.body } : {}),
  });
  if (!error) return { done: { href: conversationPath(lang, organization.slug, data) } };
  if (error.message === "CHARA_INVALID_INPUT") {
    const field = { p_quantity: "quantity", p_occupation: "occupation", p_destination: "destination", p_start_date: "startDate", start_date: "startDate", p_city_region: "cityRegion", p_body: "body" }[error.details ?? ""];
    if (field) return { errors: { [field]: t.checkField } };
    if (error.details === "p_industry") return { message: t.addIndustry };
  }
  return refusal(lang, error, returnTo, "Requesting workforce");
}

const inviteTargetSchema = z.union([z.object({ conversationId: z.uuid() }), z.object({ contactRequestId: z.uuid() })]);

// Invite to job (FR-P2 AC4; SOP step Invite to job): a member of the organisation slug invites the worker of a
// conversation, or of an accepted contact request (whose conversation is opened first), to apply to an open vacancy.
export async function inviteToJob(
  slug: string,
  target: { conversationId: string } | { contactRequestId: string },
  input: JobInvitationFormInput,
  returnTo: string,
): Promise<ConnectionActionResult> {
  const lang = await requestLang();
  const t = connectionRefusalMessages(lang);
  const parsedSlug = slugSchema.safeParse(slug);
  const parsedTarget = inviteTargetSchema.safeParse(target);
  if (!parsedSlug.success || !parsedTarget.success) return { message: errorMessages(lang).genericFailure };
  const parsed = jobInvitationFormSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (!(await isReleased("release_messaging"))) return { message: t.messagesOff };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "member", {
    mfa: false,
    hideFromOutsiders: true,
    partner: "either",
  });

  const supabase = await createClient();
  let conversationId: string;
  if ("conversationId" in parsedTarget.data) {
    conversationId = parsedTarget.data.conversationId;
  } else {
    const opened = await supabase.rpc("open_conversation", {
      p_context_type: "contact_request",
      p_context_id: parsedTarget.data.contactRequestId,
    });
    if (opened.error) return refusal(lang, opened.error, returnTo, "Opening a conversation");
    conversationId = opened.data;
  }
  const { error } = await supabase.rpc("invite_to_job", {
    p_conversation: conversationId,
    p_job: parsed.data.jobId,
    ...(parsed.data.body ? { p_body: parsed.data.body } : {}),
  });
  const href = conversationPath(lang, organization.slug, conversationId);
  revalidatePath(href);
  if (!error) return { done: { href } };
  if (error.message === "CHARA_INVALID_INPUT") return { errors: { body: t.checkMessage } };
  return refusal(lang, error, returnTo, "Inviting a worker to apply");
}

// The receiving side declines a typed message waiting for its answer (FR-P2 AC7; SOP step Track).
export async function declineConnection(connectionId: string, returnTo: string): Promise<{ message?: string }> {
  const lang = await requestLang();
  const t = connectionRefusalMessages(lang);
  const id = idSchema.safeParse(connectionId);
  if (!id.success) return { message: errorMessages(lang).genericFailure };
  if (!(await isReleased("release_messaging"))) return { message: t.messagesOff };
  await requireUser(lang);
  const { error } = await (await createClient()).rpc("set_connection_status", { p_connection: id.data, p_status: "declined" });
  revalidatePath(safeNextPath(returnTo));
  if (!error) return {};
  if (error.details === "aal2_required") redirect(mfaPath(lang, safeNextPath(returnTo)));
  if (error.message === "CHARA_INVALID_TRANSITION") return { message: t.alreadyAnswered };
  if (error.message === "CHARA_FORBIDDEN") return { message: t.cannotAnswer };
  if (error.message === "CHARA_RATE_LIMITED") return { message: t.tooManyChanges };
  return { message: faultMessage(logFault("Declining a connection", error), lang) };
}
