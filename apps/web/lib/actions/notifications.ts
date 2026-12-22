"use server";

import { revalidatePath } from "next/cache";
import {
  getUnreadNotificationCount,
  markNotificationsRead as markRead,
  saveEmailDelivery,
  saveEmailKinds,
} from "@/lib/dal/notifications";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { notificationSettingsMessages } from "@/lib/i18n/messages/worker/notification-settings";
import { requestLang } from "@/lib/i18n/server";
import { notificationSettingsPath, notificationsPath } from "@/lib/routes";
import {
  emailKindsSchemaIn,
  markReadSchema,
  notificationSettingsSchema,
  type EmailKinds,
  type NotificationSettings,
} from "@/lib/validation/notifications";
import { fieldErrors, type FieldErrors } from "@/lib/validation/sign-up";

type SaveResult = { errors?: FieldErrors; message?: string; done?: true };

export async function saveNotificationSettings(input: NotificationSettings): Promise<SaveResult> {
  const lang = await requestLang();
  const parsed = notificationSettingsSchema(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const error = await saveEmailDelivery(parsed.data.delivery);
  if (error?.message === "CHARA_FORBIDDEN") {
    return { message: notificationSettingsMessages(lang).errors.onlyEmployers };
  }
  if (error) {
    console.error("Saving the notification settings failed", { code: error.code, message: error.message });
    return { message: errorMessages(lang).genericFailure };
  }
  revalidatePath(notificationSettingsPath(lang));
  return { done: true };
}

export async function saveEmailKindSettings(input: EmailKinds): Promise<SaveResult> {
  const lang = await requestLang();
  const parsed = emailKindsSchemaIn(lang).safeParse(input);
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  const error = await saveEmailKinds(parsed.data.kinds);
  if (error?.details === "mandatory_kind") return { message: notificationSettingsMessages(lang).errors.mandatoryKind };
  if (error) {
    console.error("Saving the email choices failed", { code: error.code, message: error.message, details: error.details });
    return { message: errorMessages(lang).genericFailure };
  }
  revalidatePath(notificationSettingsPath(lang));
  return { done: true };
}

// null marks every item read. The page is revalidated so that a return to it shows the items read.
export async function markNotificationsRead(ids: string[] | null): Promise<{ message?: string }> {
  const lang = await requestLang();
  const parsed = markReadSchema.safeParse(ids);
  if (!parsed.success) return { message: errorMessages(lang).genericFailure };
  const error = await markRead(parsed.data);
  if (error) {
    console.error("Marking notifications read failed", { code: error.code, message: error.message });
    return { message: errorMessages(lang).genericFailure };
  }
  revalidatePath(notificationsPath(lang));
  return {};
}

// The header bell asks this while the Realtime channel is not connected; null when the count cannot be read.
export async function fetchUnreadNotificationCount(): Promise<number | null> {
  try {
    return await getUnreadNotificationCount();
  } catch {
    return null;
  }
}
