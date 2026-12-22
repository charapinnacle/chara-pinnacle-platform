"use server";

import type { AuthError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { isRateLimit, isWrongCode, logAuthFailure } from "@/lib/auth-errors";
import { hasVerifiedTotpFactor, listVerifiedFactors, startEnrolment, verifyTotp, type Enrolment } from "@/lib/dal/mfa";
import { getMyOrganization } from "@/lib/dal/organizations";
import { isThrottled } from "@/lib/dal/rate-limit";
import { requireUser } from "@/lib/dal/session";
import type { Locale } from "@/lib/i18n/locale";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { requestLang } from "@/lib/i18n/server";
import { homePath, onboardingPath } from "@/lib/routes";
import { mfaReturnPath } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/server";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import { codeInputSchema, enrolmentStartSchema, type CodeInput, type EnrolmentStartInput } from "@/lib/validation/mfa";
import { rememberWelcome } from "@/lib/welcome-cookie";

type MfaResult = { errors?: FieldErrors; message?: string };
type StartResult = MfaResult & { enrolment?: Enrolment };
type VerifyResult = MfaResult & { added?: true };

function verifyRefusal(error: AuthError, lang: Locale): MfaResult {
  const t = authErrorMessages(lang);
  if (isRateLimit(error)) return { message: errorMessages(lang).rateLimited };
  if (isWrongCode(error)) return { errors: { code: t.wrongCode } };
  if (error.code === "mfa_factor_not_found") return { message: t.enrolmentGone };
  logAuthFailure("Two-step verification", error);
  return { message: errorMessages(lang).genericFailure };
}

// The first factor needs no earlier proof; every further one needs a session that has passed two-step verification.
export async function startFactorEnrolment(input: EnrolmentStartInput): Promise<StartResult> {
  const lang = await requestLang();
  const t = authErrorMessages(lang);
  const user = await requireUser(lang);
  const parsed = enrolmentStartSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const started = await startEnrolment(lang, parsed.data.name, user.aal);
  if ("refused" in started) {
    if (started.refused === "name_taken") return { errors: { name: t.nameTaken } };
    return { message: started.refused === "too_many" ? t.tooManyFactors : t.aal2Required };
  }
  return { enrolment: started };
}

// A user at aal1 is enrolling the first factor and moves on; a user at aal2 is adding a backup and stays on the page.
export async function verifyEnrolment(input: CodeInput): Promise<VerifyResult | undefined> {
  const lang = await requestLang();
  const user = await requireUser(lang);
  const parsed = codeInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { factorId, code, next } = parsed.data;
  if (await isThrottled("mfa_code")) return { message: errorMessages(lang).rateLimited };
  if (user.aal !== "aal2" && (await hasVerifiedTotpFactor(lang))) return { message: authErrorMessages(lang).aal2Required };

  const supabase = await createClient();
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
  if (error) return verifyRefusal(error, lang);
  if (user.aal === "aal2") return { added: true };
  const target = mfaReturnPath(lang, next, homePath(lang, user.accountKind));
  // The welcome screen ends the owner's onboarding only, and the address that leads to it comes from the client.
  const ownerOnboarding =
    target === onboardingPath(lang, "welcome") &&
    user.accountKind === "company" &&
    (await getMyOrganization(user.id))?.role === "owner";
  if (ownerOnboarding) await rememberWelcome(user.id);
  redirect(target);
}

export async function answerChallenge(input: CodeInput): Promise<MfaResult | undefined> {
  const lang = await requestLang();
  const user = await requireUser(lang);
  const parsed = codeInputSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { factorId, code, next } = parsed.data;
  if (await isThrottled("mfa_code")) return { message: errorMessages(lang).rateLimited };
  if (!(await listVerifiedFactors(lang)).some((factor) => factor.id === factorId)) {
    return { message: authErrorMessages(lang).enrolmentGone };
  }

  const error = await verifyTotp(await createClient(), factorId, code);
  if (error) return verifyRefusal(error, lang);
  redirect(mfaReturnPath(lang, next, homePath(lang, user.accountKind)));
}
