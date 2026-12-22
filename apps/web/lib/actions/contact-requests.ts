"use server";

import { revalidatePath } from "next/cache";
import * as z from "zod";
import { CONTACT_MESSAGE_MAX, sendRefusalText } from "@/lib/contact-requests/presentation";
import { isReleased } from "@/lib/dal/release";
import { requireCandidate, requireOrgRole } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { contactRequestFormsMessages } from "@/lib/i18n/messages/network/contact-requests-forms";
import { contactRequestPresentationMessages } from "@/lib/i18n/messages/network/contact-requests-presentation";
import { requestLang } from "@/lib/i18n/server";
import { contactRequestsPath, conversationPath, findWorkersPath, orgContactRequestsPath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import {
  contactDecisionSchema,
  contactRequestFormSchema,
  type ContactDecision,
  type ContactRequestFormInput,
} from "@/lib/validation/contact-request";
import { slugSchema } from "@/lib/validation/team";

const idSchema = z.uuid();
const destinationSchema = z.string().regex(/^[A-Z]{2}$/).nullable();

export type SendContactRequestResult = { errors?: { message?: string; jobId?: string }; message?: string; done?: true };

// Sends a contact request from the organisation slug to the worker behind cardId (FR-Q3 AC1, AC12, SOP step Send). Any
// member who may search; send_contact_request checks the release, the plan, the card, the rules and the limits again.
// A refusal comes back as the reason the dialog shows, so the typed message stays. destination is the one the card was
// shaped for (the search's Destination filter or the requirement's country), so the rules the send checks are the card's.
export async function sendContactRequest(
  slug: string,
  cardId: string,
  input: ContactRequestFormInput,
  destination: string | null = null,
): Promise<SendContactRequestResult> {
  const lang = await requestLang();
  const genericFailure = errorMessages(lang).genericFailure;
  const validation = contactRequestFormsMessages(lang).validation;
  const parsedSlug = slugSchema.safeParse(slug);
  const card = idSchema.safeParse(cardId);
  const parsedDestination = destinationSchema.safeParse(destination);
  if (!parsedSlug.success || !card.success || !parsedDestination.success) return { message: genericFailure };
  const parsed = contactRequestFormSchema(lang).safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return issue?.path[0] === "jobId" ? { errors: { jobId: genericFailure } } : { errors: { message: issue?.message ?? validation.messageRequired } };
  }
  if (!(await isReleased("release_find_workers"))) return { message: contactRequestPresentationMessages(lang).refusals.findWorkersOff };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "member", {
    mfa: false,
    hideFromOutsiders: true,
    partner: "either",
  });

  const supabase = await createClient();
  const { error } = await supabase.rpc("send_contact_request", {
    p_org: organization.id,
    p_card: card.data,
    p_message: parsed.data.message,
    ...(parsed.data.jobId ? { p_job: parsed.data.jobId } : {}),
    ...(parsedDestination.data ? { p_destination: parsedDestination.data } : {}),
  });
  revalidatePath(findWorkersPath(lang, organization.slug));
  revalidatePath(orgContactRequestsPath(lang, organization.slug));
  if (!error) return { done: true };
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "p_message") {
    return { errors: { message: validation.messageTooLong(CONTACT_MESSAGE_MAX) } };
  }
  const refusal = sendRefusalText(error, lang);
  if (refusal) return { message: refusal };
  return { message: faultMessage(logFault("Sending a contact request", error), lang) };
}

export type RespondResult = { message?: string; conversationHref?: string };

// The worker's answer to a request (FR-Q3 AC8, AC11, SOP steps Decide and Reveal). After an acceptance the worker is taken to
// the new conversation, when messaging is released.
export async function respondToContactRequest(requestId: string, decision: ContactDecision): Promise<RespondResult> {
  const lang = await requestLang();
  const t = contactRequestPresentationMessages(lang).refusals;
  const id = idSchema.safeParse(requestId);
  const parsedDecision = contactDecisionSchema.safeParse(decision);
  if (!id.success || !parsedDecision.success) return { message: errorMessages(lang).genericFailure };
  if (!(await isReleased("release_find_workers"))) return { message: t.findWorkersOff };
  await requireCandidate(lang);

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("respond_to_contact_request", { p_request: id.data, p_decision: parsedDecision.data });
  revalidatePath(contactRequestsPath(lang));
  if (!error) {
    const conversation = idSchema.safeParse(data);
    return conversation.success ? { conversationHref: conversationPath(lang, null, conversation.data) } : {};
  }
  if (error.message === "CHARA_INVALID_TRANSITION") return { message: t.noLongerWaitingForYou };
  if (error.message === "CHARA_FORBIDDEN") return { message: t.notAvailable };
  if (error.message === "CHARA_RATE_LIMITED") return { message: t.tooManyChanges };
  return { message: faultMessage(logFault("Answering a contact request", error), lang) };
}

// Withdraws a request of the organisation slug that waits for the worker (NFR-U4: the next action of a pending request).
export async function withdrawContactRequest(slug: string, requestId: string): Promise<{ message?: string }> {
  const lang = await requestLang();
  const t = contactRequestPresentationMessages(lang).refusals;
  const parsedSlug = slugSchema.safeParse(slug);
  const id = idSchema.safeParse(requestId);
  if (!parsedSlug.success || !id.success) return { message: errorMessages(lang).genericFailure };
  if (!(await isReleased("release_find_workers"))) return { message: t.findWorkersOff };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "member", { hideFromOutsiders: true, partner: "either" });

  const supabase = await createClient();
  const { error } = await supabase.rpc("withdraw_contact_request", { p_org: organization.id, p_request: id.data });
  revalidatePath(orgContactRequestsPath(lang, organization.slug));
  if (!error) return {};
  if (error.message === "CHARA_INVALID_TRANSITION") return { message: t.noLongerWaitingForWorker };
  if (error.message === "CHARA_NOT_FOUND") return { message: t.notAvailable };
  if (error.message === "CHARA_RATE_LIMITED") return { message: t.tooManyChanges };
  return { message: faultMessage(logFault("Withdrawing a contact request", error), lang) };
}
