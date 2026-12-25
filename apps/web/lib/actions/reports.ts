"use server";

import * as z from "zod";
import { redirect } from "next/navigation";
import { submitReport as storeReport } from "@/lib/dal/reports";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { reportMessages } from "@/lib/i18n/messages/reports/report";
import { requestLang } from "@/lib/i18n/server";
import { contentPathFrom, vacancyIdFrom } from "@/lib/reports/target";
import { mfaPath } from "@/lib/routes";
import { isParticipantReport, reportInputSchema, reportLinkError, type ReportInput } from "@/lib/validation/report";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { slugSchema } from "@/lib/validation/team";

type ReportResult = { errors?: FieldErrors; message?: string; reference?: string };

const fieldByDetail: Record<string, string> = {
  details: "details",
  email: "email",
  category: "category",
  good_faith: "goodFaith",
  job: "link",
  path: "link",
};

function resolveTarget(type: ReportInput["type"], target: string) {
  if (isParticipantReport(type)) {
    const id = z.uuid().safeParse(target);
    if (!id.success) return null;
    if (type === "requirement") return { type, requirement: id.data } as const;
    if (type === "partner_response") return { type, response: id.data } as const;
    if (type === "message") return { type, message: id.data } as const;
    if (type === "contact_request") return { type, contactRequest: id.data } as const;
    return { type, submission: id.data } as const;
  }
  if (type === "partner_profile") {
    const partner = slugSchema.safeParse(target);
    return partner.success ? ({ type, partner: partner.data } as const) : null;
  }
  if (type === "profile") {
    const application = z.uuid().safeParse(target);
    return application.success ? ({ type, application: application.data } as const) : null;
  }
  if (type === "content") {
    const path = contentPathFrom(target);
    return path ? ({ type, path } as const) : null;
  }
  const job = vacancyIdFrom(target);
  return job ? ({ type, job } as const) : null;
}

// Anyone may report: a visitor, a candidate, a member of a company. The database decides what can be reported by whom
// (a public vacancy, a company through one, a page, a public partner profile, an applicant of the caller's own
// organisation, or a job order, response, submission, message or contact request the caller takes part in) and counts the attempt against the
// visitor throttle, so nothing here repeats those rules.
export async function submitReport(input: ReportInput): Promise<ReportResult> {
  const lang = await requestLang();
  const t = reportMessages(lang);
  const parsed = reportInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { type, target, category, details, email } = parsed.data;
  const resolved = resolveTarget(type, target);
  if (!resolved) {
    if (isParticipantReport(type)) return { message: t.itemNotFound };
    return type === "partner_profile" ? { message: t.partnerNotPublic } : { errors: { link: reportLinkError(type, lang) } };
  }

  const stored = await storeReport(resolved, { category, details, email });
  if (stored.ok) return { reference: stored.reference };
  const { error } = stored;

  if (error.message === "CHARA_RATE_LIMITED") return { message: t.rateLimited };
  if (error.message === "CHARA_NOT_FOUND") {
    if (isParticipantReport(type)) return { message: t.itemNotFound };
    if (type === "partner_profile") return { message: t.partnerNotPublic };
    return type === "profile" ? { message: t.applicantNotFound } : { errors: { link: t.vacancyNotPublic } };
  }
  if (error.message === "CHARA_FORBIDDEN") {
    if (error.details === "aal2_required") redirect(mfaPath(lang));
    if (error.details === "sign_in_required" && isParticipantReport(type)) return { message: t.signInToReport };
    // A failed proof of the throttle is also CHARA_FORBIDDEN; it is a fault of ours and is never put on a member.
    if (error.details === "sign_in_required" || (type === "profile" && error.details !== "p_proof")) return { message: t.membersOnly };
  }
  const field = error.message === "CHARA_INVALID_INPUT" && error.details ? fieldByDetail[error.details] : undefined;
  if (field) return { errors: { [field]: t.checkValue } };
  console.error("Submitting the report failed", { code: error.code, message: /^CHARA_[A-Z_]+$/.test(error.message) ? error.message : undefined });
  return { message: errorMessages(lang).genericFailure };
}
