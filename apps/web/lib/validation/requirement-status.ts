import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { requirementStatusTexts } from "@/lib/i18n/messages/network/requirement-status";

type Enums = Database["public"]["Enums"];

const visibilities = ["private", "job_order_marketplace"] as const satisfies readonly Enums["requirement_visibility"][];

// The two publishing channels of decision 3.1; requirementStatusTexts(lang).visibility names them with the words of FR-M1
// AC9.
export const publishFormSchema = byLang((lang) =>
  z.object({
    visibility: z.enum(visibilities, { error: requirementStatusTexts(lang).chooseVisibility }),
    showIdentity: z.boolean(),
  }),
);

export type PublishFormInput = z.input<ReturnType<typeof publishFormSchema>>;

// A close names why: filled (the workers were found) makes the status filled, cancelled closes it; expired is the daily
// job's reason only.
export const closeReasons = ["filled", "cancelled"] as const;
export type CloseReason = (typeof closeReasons)[number];

export const closeFormSchema = byLang((lang) =>
  z.object({
    reason: z.enum(closeReasons, { error: requirementStatusTexts(lang).chooseCloseReason }),
  }),
);

export type CloseFormInput = z.input<ReturnType<typeof closeFormSchema>>;
