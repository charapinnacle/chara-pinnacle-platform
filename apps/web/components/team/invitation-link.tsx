"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { toastError } from "@/components/feedback/toast-store";
import { controlClassName } from "@/components/forms/control-class";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { formatDate } from "@/lib/i18n/format";
import { orgTeamMessages } from "@/lib/i18n/messages/company/org-team";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import type { MemberRole } from "@/lib/validation/team";

type InvitationLinkProps = {
  path: string;
  email: string;
  role: MemberRole;
  expiresAt: string;
  onDone: () => void;
};

// The link holds the only copy of the token outside the invitee's inbox, so it is shown here and never again.
export function InvitationLink({ path, email, role, expiresAt, onDone }: InvitationLinkProps) {
  const [copied, setCopied] = useState(false);
  const lang = useLang();
  const t = orgTeamMessages(lang);
  const link = `${window.location.origin}${path}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
    } catch {
      toastError(t.couldNotCopy, t.copyByHand);
    }
  }

  return (
    <div className="grid gap-4">
      <Notice tone="info" role="status">
        {rich(t.emailing(email), { email: (chunk) => <span dir="ltr">{chunk}</span> })}
      </Notice>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-body">
        <dt className="text-muted-foreground">{t.role}</dt>
        <dd>{formsMessages(lang).memberRoles[role]}</dd>
        <dt className="text-muted-foreground">{t.expiresOn}</dt>
        <dd>{formatDate(expiresAt, lang)}</dd>
      </dl>
      <input
        readOnly
        autoFocus
        aria-label={t.invitationLink}
        dir="ltr"
        value={link}
        onFocus={(event) => event.currentTarget.select()}
        className={`h-12 w-full min-w-0 border ${controlClassName}`}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" className="w-full" onClick={copy}>
          {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
          {copied ? t.copied : t.copyLink}
        </FormButton>
        <FormButton type="button" onClick={onDone}>
          {t.done}
        </FormButton>
      </div>
    </div>
  );
}
