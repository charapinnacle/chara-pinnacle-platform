"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { paymentsAvailable, requestHostedSession, type HostedSession } from "@/lib/dal/billing";
import { requireOrgRole } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { billingActionsMessages } from "@/lib/i18n/messages/company/billing-actions";
import { requestLang } from "@/lib/i18n/server";
import { billingPath, mfaPath, organizationProfilePath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";
import { checkoutInputSchema, legalEntityFormSchema, type CheckoutInput, type LegalEntityFormInput } from "@/lib/validation/billing";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

type BillingResult = { errors?: FieldErrors; message?: string };

function fieldRefusal(field: string, lang: Locale): FieldErrors | undefined {
  const t = billingActionsMessages(lang);
  switch (field) {
    case "billing_country":
      return { billingCountry: t.chooseBillingCountry };
    case "vat_id":
      return { vatId: t.checkVatId };
    case "registration_number":
      return { registrationNumber: t.checkRegistrationNumber };
    case "identifier":
      return { vatId: t.identifierRequired, registrationNumber: t.identifierRequired };
    default:
      return undefined;
  }
}

// A refused session is told apart by the function's reason: a lapsed second step sends the person to confirm it again,
// the rest is said in words. A failure of the provider or the network says only that nothing was charged.
function refusalResult(session: Extract<HostedSession, { refusal: object }>, slug: string, lang: Locale): BillingResult {
  const { status, reason, field } = session.refusal;
  const t = billingActionsMessages(lang);
  if (status === 401 || reason === "aal2_required") redirect(mfaPath(lang, billingPath(lang, slug)));
  if (reason && Object.hasOwn(t.reasons, reason)) return { message: t.reasons[reason as keyof typeof t.reasons] };
  const errors = status === 400 && field ? fieldRefusal(field, lang) : undefined;
  if (errors) return { errors };
  if (reason === "legal_entity_identifier_required") return { errors: fieldRefusal("identifier", lang) };
  return { message: t.billingFailure };
}

export async function startCheckout(input: CheckoutInput): Promise<BillingResult | undefined> {
  const lang = await requestLang();
  const parsed = checkoutInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { slug, ...fields } = parsed.data;
  const { organization } = await requireOrgRole(lang, slug, "admin", { partner: "either" });
  if (!(await paymentsAvailable())) return { message: billingActionsMessages(lang).paymentsUnavailable };

  const session = await requestHostedSession({
    action: "checkout",
    orgId: organization.id,
    planCode: fields.planCode,
    billingCountry: fields.billingCountry,
    vatId: fields.vatId || null,
    registrationNumber: fields.registrationNumber || null,
    termsVersion: fields.termsVersion,
    disclosedTrialDays: fields.disclosedTrialDays,
  });
  if ("url" in session) redirect(session.url);
  // The function has saved the submitted tax data, so the page now shows the disclosures that apply to it.
  if (session.refusal.reason === "trial_changed") revalidatePath(`${billingPath(lang, slug)}/checkout`);
  return refusalResult(session, slug, lang);
}

export async function openPortal(slug: string): Promise<BillingResult | undefined> {
  const lang = await requestLang();
  const t = billingActionsMessages(lang);
  const parsed = slugSchema.safeParse(slug);
  if (!parsed.success) return { message: t.billingFailure };
  const { organization } = await requireOrgRole(lang, parsed.data, "admin", { partner: "either" });
  if (!(await paymentsAvailable())) return { message: t.paymentsUnavailable };

  const session = await requestHostedSession({ action: "portal", orgId: organization.id });
  if ("url" in session) redirect(session.url);
  return refusalResult(session, parsed.data, lang);
}

function identifierRefusal(error: PostgrestError, back: string, lang: Locale): BillingResult {
  const t = billingActionsMessages(lang);
  if (error.message === "CHARA_FORBIDDEN" && error.details === "aal2_required") redirect(mfaPath(lang, back));
  if (error.message === "CHARA_INVALID_INPUT" && error.details === "legal_entity_identifier") {
    return { errors: { identifier: t.checkIdentifier } };
  }
  if (error.details === "legal_entity_identifier_locked") return { message: t.identifierLocked };
  if (error.details === "organization_suspended") return { message: t.identifierSuspended };
  console.error("Setting the identifier failed", { code: error.code, message: error.message });
  return { message: t.identifierNotSaved };
}

export async function saveLegalEntityIdentifier(slug: string, input: LegalEntityFormInput): Promise<BillingResult> {
  const lang = await requestLang();
  const parsedSlug = slugSchema.safeParse(slug);
  const parsed = legalEntityFormSchema(lang).safeParse(input);
  if (!parsedSlug.success) return { message: billingActionsMessages(lang).identifierNotSaved };
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { organization } = await requireOrgRole(lang, parsedSlug.data, "owner", { partner: "either" });
  // An employer records the identifier on its billing page, a recruitment or staffing company on its company profile.
  const page = organization.type === "employer" ? billingPath(lang, parsedSlug.data) : organizationProfilePath(lang, parsedSlug.data);

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_legal_entity_identifier", {
    p_org: organization.id,
    p_identifier: parsed.data.identifier,
    p_kind: parsed.data.identifierKind,
  });
  if (error) return identifierRefusal(error, page, lang);
  revalidatePath(page);
  return {};
}
