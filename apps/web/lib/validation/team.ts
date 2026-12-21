import type { Database } from "@chara-pinnacle/db-types";
import * as z from "zod";
import { type Locale } from "@/lib/i18n/locale";
import { byLang } from "@/lib/i18n/messages";
import { orgTeamValidationMessages } from "@/lib/i18n/messages/company/org-team-validation";
import { emailSchemaIn, type AccountChoice } from "@/lib/validation/sign-up";

export type MemberRole = Database["public"]["Enums"]["member_role"];
export type OrganizationType = Database["public"]["Enums"]["organization_type"];

const accountLabels = orgTeamValidationMessages("en").invitationAccounts;

// The account an invitation asks for: one of the type of the inviting organisation (FR-J1), which sign-up stores as the
// account choice (an employer is a plain company account, a partner a company account of its type). The label is English;
// invitationAccountLabel gives it in the page's language.
export const invitationAccounts = {
  employer: { choice: "company", label: accountLabels.employer },
  recruitment_company: { choice: "recruitment_company", label: accountLabels.recruitment_company },
  staffing_company: { choice: "staffing_company", label: accountLabels.staffing_company },
} as const satisfies Record<OrganizationType, { choice: AccountChoice; label: string }>;

// The account an invitation asks for as the object of "create": "an employer account", "darbdavio paskyrą".
export function invitationAccountLabel(type: OrganizationType, lang: Locale): string {
  return orgTeamValidationMessages(lang).invitationAccounts[type];
}

export function workerCannotJoin(type: OrganizationType, lang: Locale): string {
  return orgTeamValidationMessages(lang).workerCannotJoin[type];
}

export type InvitableRole = Exclude<MemberRole, "owner">;

export const roleSchema = z.enum(["owner", "admin", "member"] as const satisfies readonly MemberRole[]);
export const invitableRoleSchema = roleSchema.exclude(["owner"]);

export const slugSchema = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).max(60);

// 32 random bytes as base64url, as invite_member returns them.
export const invitationTokenSchema = z.string().regex(/^[A-Za-z0-9_-]{43}$/);

export const inviteFormSchema = byLang((lang) =>
  z.object({
    email: emailSchemaIn(lang),
    role: roleSchema.exclude(["owner"], { error: orgTeamValidationMessages(lang).chooseRole }),
  }),
);

export const inviteInputSchema = byLang((lang) => inviteFormSchema(lang).extend({ slug: slugSchema }));

export const roleChangeSchema = z.object({
  slug: slugSchema,
  userId: z.uuid(),
  role: invitableRoleSchema,
});

export const memberSchema = z.object({ slug: slugSchema, userId: z.uuid() });

export const transferFormSchema = byLang((lang) =>
  z.object({ userId: z.uuid({ error: orgTeamValidationMessages(lang).chooseOwner }) }),
);

export type InviteFormInput = z.input<ReturnType<typeof inviteFormSchema>>;
export type InviteFormOutput = z.output<ReturnType<typeof inviteFormSchema>>;
export type TransferFormInput = z.input<ReturnType<typeof transferFormSchema>>;

export function memberLimitMessage(limit: number | null, lang: Locale): string {
  const t = orgTeamValidationMessages(lang);
  return limit === null ? t.memberLimitReached : t.memberLimit(limit);
}
