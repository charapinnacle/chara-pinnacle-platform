"use server";

import type { AuthError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import {
  GENERIC_FAILURE,
  isRateLimit,
  isWrongCode,
  logAuthFailure,
  RATE_LIMITED,
} from "@/lib/auth-errors";
import {
  hasVerifiedFactor,
  listVerifiedFactors,
  prepareEnrolment,
  startEnrolment,
  verifyTotp,
  type Enrolment,
  type EnrolmentRefusal,
} from "@/lib/dal/mfa";
import { getMyOrganization } from "@/lib/dal/organizations";
import { isThrottled } from "@/lib/dal/rate-limit";
import { requireUser, type CurrentUser } from "@/lib/dal/session";
import { defaultLocale } from "@/lib/i18n/locale";
import { homePath, onboardingPath } from "@/lib/routes";
import { mfaReturnPath } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/server";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";
import {
  AAL2_REQUIRED,
  codeInputSchema,
  enrolmentStartSchema,
  NAME_TAKEN,
  nextInputSchema,
  TOO_MANY_FACTORS,
  WRONG_CODE,
  type CodeInput,
  type EnrolmentStartInput,
  type NextInput,
} from "@/lib/validation/mfa";
import { rememberWelcome } from "@/lib/welcome-cookie";

type MfaResult = { errors?: FieldErrors; message?: string };
type StartResult = MfaResult & { enrolment?: Enrolment };
type PrepareResult = MfaResult & { ready?: true };
type VerifyResult = MfaResult & { added?: true };

const ENROLMENT_GONE = "This setup is no longer valid. Reload the page to start again.";

function verifyRefusal(error: AuthError): MfaResult {
  if (isRateLimit(error)) return { message: RATE_LIMITED };
  if (isWrongCode(error)) return { errors: { code: WRONG_CODE } };
  if (error.code === "mfa_factor_not_found") return { message: ENROLMENT_GONE };
  logAuthFailure("Two-step verification", error);
  return { message: GENERIC_FAILURE };
}

function enrolmentRefusal(refused: EnrolmentRefusal): MfaResult {
  if (refused === "name_taken") return { errors: { name: NAME_TAKEN } };
  return { message: refused === "too_many" ? TOO_MANY_FACTORS : AAL2_REQUIRED };
}

// A user at aal1 has enrolled the first factor and moves on; the welcome screen ends the owner's onboarding only, and
// the address that leads to it comes from the client.
async function leaveFirstEnrolment(user: CurrentUser, next: string | undefined): Promise<never> {
  const target = mfaReturnPath(defaultLocale, next, homePath(defaultLocale, user.accountKind));
  const ownerOnboarding =
    target === onboardingPath(defaultLocale, "welcome") &&
    user.accountKind === "company" &&
    (await getMyOrganization(user.id))?.role === "owner";
  if (ownerOnboarding) await rememberWelcome(user.id);
  redirect(target);
}

// The first factor needs no earlier proof; every further one needs a session that has passed two-step verification.
export async function startFactorEnrolment(input: EnrolmentStartInput): Promise<StartResult> {
  const user = await requireUser(defaultLocale);
  const parsed = enrolmentStartSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const started = await startEnrolment(defaultLocale, parsed.data.name, user.aal);
  if ("refused" in started) return enrolmentRefusal(started.refused);
  return { enrolment: started };
}

// The browser enrols the passkey with Auth itself (the private key never leaves the device), after the same checks as
// an authenticator app. Auth refuses a further factor at aal1 too, so a call made around this check gains nothing.
export async function preparePasskeyEnrolment(input: EnrolmentStartInput): Promise<PrepareResult> {
  const user = await requireUser(defaultLocale);
  const parsed = enrolmentStartSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };

  const refused = await prepareEnrolment(await createClient(), defaultLocale, parsed.data.name, user.aal);
  return refused ? enrolmentRefusal(refused) : { ready: true };
}

// The browser verified the first passkey with Auth, so the session it sends is at aal2 when that worked.
export async function finishPasskeyEnrolment(input: NextInput): Promise<MfaResult | undefined> {
  const user = await requireUser(defaultLocale);
  if (user.aal !== "aal2") return { message: GENERIC_FAILURE };
  await leaveFirstEnrolment(user, nextInputSchema.safeParse(input).data?.next);
}

// A user at aal1 is enrolling the first factor and moves on; a user at aal2 is adding a backup and stays on the page.
export async function verifyEnrolment(input: CodeInput): Promise<VerifyResult | undefined> {
  const user = await requireUser(defaultLocale);
  const parsed = codeInputSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { factorId, code, next } = parsed.data;
  if (await isThrottled("mfa_code")) return { message: RATE_LIMITED };
  if (user.aal !== "aal2" && (await hasVerifiedFactor(defaultLocale))) return { message: AAL2_REQUIRED };

  const supabase = await createClient();
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code });
  if (error) return verifyRefusal(error);
  if (user.aal === "aal2") return { added: true };
  await leaveFirstEnrolment(user, next);
}

export async function answerChallenge(input: CodeInput): Promise<MfaResult | undefined> {
  const user = await requireUser(defaultLocale);
  const parsed = codeInputSchema.safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const { factorId, code, next } = parsed.data;
  if (await isThrottled("mfa_code")) return { message: RATE_LIMITED };
  if (!(await listVerifiedFactors(defaultLocale)).some((factor) => factor.id === factorId && factor.type === "totp")) {
    return { message: ENROLMENT_GONE };
  }

  const error = await verifyTotp(await createClient(), factorId, code);
  if (error) return verifyRefusal(error);
  redirect(mfaReturnPath(defaultLocale, next, homePath(defaultLocale, user.accountKind)));
}

// The browser answered the passkey challenge with Auth, so the session it sends is at aal2 when that worked.
export async function finishPasskeyChallenge(input: NextInput): Promise<MfaResult | undefined> {
  const user = await requireUser(defaultLocale);
  if (user.aal !== "aal2") return { message: GENERIC_FAILURE };
  redirect(mfaReturnPath(defaultLocale, nextInputSchema.safeParse(input).data?.next, homePath(defaultLocale, user.accountKind)));
}
