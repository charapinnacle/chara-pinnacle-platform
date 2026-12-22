import { isProfileField, licensedPartnersPath, profileFieldsIn } from "@/lib/applications/presentation";
import { asLocale, intlLocale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { applicationRefusalMessages } from "@/lib/i18n/messages/worker/application-refusals";
import { applyFormMessages } from "@/lib/i18n/messages/worker/apply-form";
import { settingsPath } from "@/lib/routes";
import type { FieldErrors } from "@/lib/validation/sign-up";

// Every reason apply_to_job or the apply action can refuse an application for, in the terms the candidate can act on (D89).
export type ApplyRefusal =
  | { kind: "not_open" }
  | { kind: "profile_incomplete"; missing: string[] }
  | { kind: "rate_limited"; retryAfterSeconds: number | null }
  | { kind: "document_not_found" }
  | { kind: "not_candidate" }
  | { kind: "account_inactive" }
  | { kind: "direct_hiring_blocked" }
  | { kind: "invalid_input"; field: "coverNote" | "documentIds" }
  | { kind: "fault"; reference: string };

export type RefusalLink = { label: string; href: string };

export type ApplyActionResult = { errors?: FieldErrors; message?: string; notOpen?: boolean; links?: RefusalLink[] };

export function applyRefusalResult(refusal: ApplyRefusal, lang: string): ApplyActionResult {
  const locale = asLocale(lang);
  const t = applicationRefusalMessages(locale);
  switch (refusal.kind) {
    case "not_open":
      return { message: applyFormMessages(locale).notAccepting, notOpen: true };
    case "profile_incomplete": {
      const missing = refusal.missing.filter(isProfileField);
      if (missing.length === 0) {
        return { message: t.completePassport, links: [{ label: t.openPassport, href: `/${lang}/passport` }] };
      }
      const fields = profileFieldsIn(locale);
      const inWords = new Intl.ListFormat(intlLocale(locale), { type: "conjunction" });
      return {
        message: t.addFields(inWords.format(missing.map((name) => t.fieldsInSentence[name]))),
        links: missing.map((name) => ({ label: t.addField[name], href: `/${lang}/passport#${fields[name].section}` })),
      };
    }
    case "rate_limited":
      return {
        message:
          refusal.retryAfterSeconds === null
            ? t.rateLimitedLater
            : t.rateLimitedIn(errorMessages(locale).tryAgainIn(Math.ceil(refusal.retryAfterSeconds / 60))),
      };
    case "document_not_found":
      return { message: t.documentNotFound };
    case "not_candidate":
      return { message: t.notCandidate };
    case "account_inactive":
      return { message: t.accountInactive, links: [{ label: t.goToSettings, href: settingsPath(lang) }] };
    case "direct_hiring_blocked":
      return {
        message: t.directHiringBlocked,
        links: [{ label: applyFormMessages(locale).hiringRules.findLicensedPartners, href: licensedPartnersPath(lang) }],
      };
    case "invalid_input":
      return refusal.field === "coverNote" ? { errors: { coverNote: t.coverNoteTooLong } } : { errors: { documentIds: t.tooManyDocuments } };
    case "fault":
      return { message: t.fault(refusal.reference) };
  }
}
