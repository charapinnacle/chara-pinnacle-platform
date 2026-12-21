import * as z from "zod";
import { byLang } from "@/lib/i18n/messages";
import { workforceCommitmentMessages } from "@/lib/i18n/messages/network/workforce-commitment";
import type { Locale } from "@/lib/i18n/locale";

export const COMMITMENT_SLUG = "employer-pays-commitment";
// The commitment is a separate confirmation, never ticked in advance (FR-J3 AC1).
export const commitmentSchemaIn = byLang((lang) =>
  z.object({
    confirmed: z.boolean().refine(Boolean, { error: workforceCommitmentMessages(lang).required }),
  }),
);

export const commitmentSchema = commitmentSchemaIn("en");

export type CommitmentInput = z.input<typeof commitmentSchema>;

// partner_commitment_status: the current version, whether it is the draft, whether the organisation holds an acceptance
// of it, and the version its owner last accepted (null when none).
export const commitmentStatusSchema = z
  .object({
    version: z.number().int().min(0),
    is_draft: z.boolean(),
    accepted: z.boolean(),
    accepted_version: z.number().int().min(0).nullable(),
  })
  .transform(({ version, is_draft, accepted, accepted_version }) => ({
    version,
    isDraft: is_draft,
    accepted,
    acceptedVersion: accepted_version,
  }));

export type CommitmentStatus = z.output<typeof commitmentStatusSchema>;

// A commitment the organisation has not accepted in its current version, with that version as the owner accepts it.
export type CommitmentBlock = {
  outdated: boolean;
  title: string;
  version: number;
  changeSummary: string;
  publishedAt: string;
  isDraft: boolean;
};

// An earlier version was accepted but the current one is not: the commitment changed (or the owner withdrew it). After a
// transfer of ownership the new owner has accepted no version, which is "not accepted", not "outdated".
export function commitmentOutdated(status: CommitmentStatus): boolean {
  return !status.accepted && status.acceptedVersion !== null;
}

// Why responses and submissions are blocked while the commitment is not accepted in its current version, and who acts
// (FR-J3 AC4, FR-S4 AC7, NFR-U4): the owner accepts, everyone else asks the owner.
export function commitmentBlockedText(owner: boolean, outdated: boolean, lang: Locale): string {
  const t = workforceCommitmentMessages(lang).blocked;
  if (owner) return outdated ? t.ownerOutdated : t.owner;
  return outdated ? t.memberOutdated : t.member;
}
