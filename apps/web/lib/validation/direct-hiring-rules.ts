import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { workforceHiringRulesMessages } from "@/lib/i18n/messages/network/workforce-hiring-rules";
import { staffReasonSchemaIn } from "@/lib/validation/admin";

// The direct-hiring rules editor (FR-Q5 AC3, AC10; NFR-O5). The bounds mirror admin_upsert_direct_hiring_rule, which checks
// them again: a notice of 20 to 1,000 characters on one paragraph, a legal opinion reference of 1 to 200 and a reason of 10
// to 500.

export type DirectHiringRuleValue = Database["public"]["Enums"]["direct_hiring_rule_value"];

export const NOTICE_MIN = 20;
export const NOTICE_MAX = 1000;
export const REFERENCE_MAX = 200;

export const ruleLabels = {
  allowed: "Direct hiring allowed",
  licensed_partner_required: "Licensed partner required",
  blocked: "Direct hiring blocked",
} as const satisfies Record<DirectHiringRuleValue, string>;

export const ruleValues = Object.keys(ruleLabels) as [DirectHiringRuleValue, ...DirectHiringRuleValue[]];

export type DirectHiringRule = {
  id: string;
  sourceCountry: string;
  sourceName: string;
  destinationCountry: string | null;
  destinationName: string | null;
  rule: DirectHiringRuleValue;
  notice: string;
  legalOpinionRef: string;
  updatedByName: string | null;
  updatedAt: string;
  reviewDue: boolean;
};

export type DirectHiringRuleChange = {
  id: number;
  createdAt: string;
  actorName: string | null;
  action: "created" | "updated" | "deleted";
  before: RuleValues | null;
  after: RuleValues | null;
  reason: string | null;
};

// The audit row drops null values (private.audit_admin strips them), so a rule for all destinations has no
// destination_country there.
const ruleValuesSchema = z.object({
  source_country: z.string(),
  destination_country: z.string().nullable().default(null),
  rule: z.enum(ruleValues),
  notice: z.string(),
  legal_opinion_ref: z.string(),
});

export type RuleValues = z.infer<typeof ruleValuesSchema>;

// The values of an audit row, or null when the row has none (before a creation, after a deletion) or they are not
// the shape this editor writes.
export function parseRuleValues(value: unknown): RuleValues | null {
  const parsed = ruleValuesSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

const notOneLine = (value: string) => !/\p{Cc}/u.test(value);

export const ruleFormSchemaIn = byLang((lang) => {
  const t = workforceHiringRulesMessages(lang).errors;
  const countrySchema = z.string().regex(/^[A-Z]{2}$/, t.chooseCountry);
  return z
    .object({
      sourceCountry: countrySchema,
      destinationCountry: z.union([z.literal(""), countrySchema]),
      rule: z.string().pipe(z.enum(ruleValues, { error: t.chooseRule })),
      notice: z
        .string({ error: t.enterNotice })
        .trim()
        .min(NOTICE_MIN, t.noticeTooShort(NOTICE_MIN))
        .max(NOTICE_MAX, t.noticeTooLong(NOTICE_MAX))
        .refine(notOneLine, t.noticeOneParagraph),
      legalOpinionRef: z
        .string({ error: t.enterReference })
        .trim()
        .min(1, t.enterReference)
        .max(REFERENCE_MAX, t.referenceTooLong(REFERENCE_MAX))
        .refine(notOneLine, t.referenceOneLine),
      reason: staffReasonSchemaIn(lang),
    })
    .refine((values) => values.destinationCountry === "" || values.destinationCountry !== values.sourceCountry, {
      path: ["destinationCountry"],
      message: t.otherDestination,
    });
});

export const ruleFormSchema = ruleFormSchemaIn("en");

export type RuleForm = z.input<typeof ruleFormSchema>;
export type RuleInput = z.output<typeof ruleFormSchema>;

export const deleteRuleFormSchemaIn = byLang((lang) => z.object({ reason: staffReasonSchemaIn(lang) }));

export const deleteRuleFormSchema = deleteRuleFormSchemaIn("en");

export type DeleteRuleForm = z.input<typeof deleteRuleFormSchema>;

export const deleteRuleInputSchemaIn = byLang((lang) => deleteRuleFormSchemaIn(lang).extend({ id: z.uuid() }));

export function pairText(values: Pick<RuleValues, "source_country" | "destination_country">): string {
  return `${values.source_country} → ${values.destination_country ?? "all destinations"}`;
}

// One line per change for the history: what the rule was and became, in the words of the list.
export function changeText(change: DirectHiringRuleChange): string {
  const { before, after } = change;
  if (change.action === "created" && after) return `Added ${pairText(after)}: ${ruleLabels[after.rule]}`;
  if (change.action === "deleted" && before) return `Deleted ${pairText(before)}: ${ruleLabels[before.rule]}`;
  if (change.action === "updated" && before && after) {
    const changed = [
      before.rule !== after.rule ? `rule ${ruleLabels[before.rule]} → ${ruleLabels[after.rule]}` : null,
      before.notice !== after.notice ? "notice" : null,
      before.legal_opinion_ref !== after.legal_opinion_ref ? `legal opinion ${before.legal_opinion_ref} → ${after.legal_opinion_ref}` : null,
    ].filter((part) => part !== null);
    return `Changed ${pairText(after)}: ${changed.join("; ")}`;
  }
  return "Changed a rule";
}

export function emptyRuleForm(): RuleForm {
  return { sourceCountry: "", destinationCountry: "", rule: "", notice: "", legalOpinionRef: "", reason: "" };
}

export function ruleFormFrom(rule: DirectHiringRule): RuleForm {
  return {
    sourceCountry: rule.sourceCountry,
    destinationCountry: rule.destinationCountry ?? "",
    rule: rule.rule,
    notice: rule.notice,
    legalOpinionRef: rule.legalOpinionRef,
    reason: "",
  };
}
