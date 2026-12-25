import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { notificationSettingsMessages } from "@/lib/i18n/messages/worker/notification-settings";

const emailDeliveries = ["immediate", "daily_summary"] as const;

export const DAILY_SUMMARY_TIME_TEXT = "08:00 Central European time";

export type EmailDelivery = (typeof emailDeliveries)[number];

export const notificationSettingsSchema = byLang((lang) =>
  z.strictObject({
    delivery: z.enum(emailDeliveries, { error: notificationSettingsMessages(lang).errors.chooseDelivery }),
  }),
);

export type NotificationSettings = z.infer<ReturnType<typeof notificationSettingsSchema>>;

// The email choice per optional kind, as the form holds it; which kinds may be chosen is the database's to decide.
export const emailKindsSchemaIn = byLang((lang) =>
  z.strictObject({
    kinds: z
      .record(z.string().regex(/^[a-z][a-z_]{1,62}$/), z.boolean())
      .refine((kinds) => Object.keys(kinds).length > 0, { error: notificationSettingsMessages(lang).errors.chooseKind }),
  }),
);

export type EmailKinds = z.infer<ReturnType<typeof emailKindsSchemaIn>>;

export const markReadSchema = z.array(z.uuid()).min(1).max(100).nullable();
