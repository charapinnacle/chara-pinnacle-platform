import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { settingsFormMessages } from "@/lib/i18n/messages/worker/settings-forms";

export const displayNameSchema = byLang((lang) =>
  z.object({
    name: z.string().trim().max(100, { error: settingsFormMessages(lang).displayName.tooLong }),
  }),
);

export type DisplayNameInput = z.infer<ReturnType<typeof displayNameSchema>>;
