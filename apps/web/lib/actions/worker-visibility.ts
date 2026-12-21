"use server";

import type { PostgrestError } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import * as z from "zod";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import type { Locale } from "@/lib/i18n/locale";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { passportActionMessages } from "@/lib/i18n/messages/worker/passport-actions";
import { requestLang } from "@/lib/i18n/server";
import { homePath } from "@/lib/routes";
import { createClient } from "@/lib/supabase/server";

export type VisibilityResult = { message: string } | { message?: undefined; visible: boolean; visibleSince: string | null };
export type SectionsResult = { message?: string };

const visibilitySchema = z.object({ visible: z.boolean(), version: z.number().int().nonnegative().nullable() });
const storedSchema = z.object({ visible: z.boolean(), visible_since: z.string().nullable() });
const sectionsSchema = z.object({ training: z.boolean(), employmentHistory: z.boolean(), industries: z.boolean() });

function refusal(error: PostgrestError, action: string, lang: Locale): string {
  const t = passportActionMessages(lang);
  if (error.message === "CHARA_FORBIDDEN" && error.details === "release_off") return t.releaseOff;
  if (error.message === "CHARA_FORBIDDEN" && error.details === "profile_not_active") return t.notActive;
  if (error.message === "CHARA_CONSENT_REQUIRED") return t.wordingChanged;
  return faultMessage(logFault(action, error), lang);
}

function settle(lang: Locale): void {
  revalidatePath(`/${lang}/passport`);
  revalidatePath(homePath(lang, "worker"));
}

// Turns the worker's own Find Workers card on with the version of the consent the worker read, or off (FR-Q1 AC2, AC6).
// The database checks the caller, the account and the version again and writes the consent row and the audit row.
export async function setWorkerVisibility(visible: boolean, version: number | null): Promise<VisibilityResult> {
  const lang = await requestLang();
  const parsed = visibilitySchema.safeParse({ visible, version });
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  await requireUser(lang);
  if (!(await isReleased("release_find_workers"))) return { message: passportActionMessages(lang).releaseOff };

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("set_worker_visibility", {
    p_visible: parsed.data.visible,
    ...(parsed.data.version === null ? {} : { p_version: parsed.data.version }),
  });
  if (error) return { message: refusal(error, "Find Workers visibility change", lang) };
  settle(lang);
  const stored = storedSchema.parse(data);
  return { visible: stored.visible, visibleSince: stored.visible_since };
}

// The full profile (name, city, the whole passport and the checked documents) for companies that may search workers; only
// while the card is listed, which the database checks again.
export async function setFullProfileVisibility(visible: boolean): Promise<SectionsResult> {
  const lang = await requestLang();
  if (typeof visible !== "boolean") return { message: errorMessages(lang).genericFailure };
  await requireUser(lang);
  if (!(await isReleased("release_find_workers"))) return { message: passportActionMessages(lang).releaseOff };

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_full_profile_visibility", { p_visible: visible });
  if (error) {
    if (error.message === "CHARA_INVALID_STATE" && error.details === "not_listed") {
      return { message: passportActionMessages(lang).showCardFirst };
    }
    return { message: refusal(error, "Full profile visibility change", lang) };
  }
  settle(lang);
  return {};
}

// The optional sections of the card (FR-Q1 AC5).
export async function setCardSections(sections: { training: boolean; employmentHistory: boolean; industries: boolean }): Promise<SectionsResult> {
  const lang = await requestLang();
  const parsed = sectionsSchema.safeParse(sections);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  await requireUser(lang);
  if (!(await isReleased("release_find_workers"))) return { message: passportActionMessages(lang).releaseOff };

  const supabase = await createClient();
  const { error } = await supabase.rpc("set_card_sections", {
    p_training: parsed.data.training,
    p_employment_history: parsed.data.employmentHistory,
    p_industries: parsed.data.industries,
  });
  if (error) return { message: refusal(error, "Find Workers card sections change", lang) };
  settle(lang);
  return {};
}
