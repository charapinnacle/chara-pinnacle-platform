"use client";

import { Notice } from "@/components/forms/notice";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";
import { useLang } from "@/lib/i18n/use-lang";
import { isDraftDocument, type LegalDocumentSummary } from "@/lib/validation/consents";
import type { AccountChoice } from "@/lib/validation/sign-up";

// FR-S4: until counsel approves them, the partner documents are drafts; a partner choice says so above the boxes that
// accept them. The worker and employer choices keep their Phase 1 look (a Draft badge per document only).
export function PartnerDraftNotice({ choice, documents }: { choice: AccountChoice; documents: readonly LegalDocumentSummary[] }) {
  const lang = useLang();
  if (choice === "worker" || choice === "company" || !documents.some(isDraftDocument)) return null;
  return (
    <Notice role="note" tone="info">
      {consentMessages(lang).partnerDraftNotice}
    </Notice>
  );
}
