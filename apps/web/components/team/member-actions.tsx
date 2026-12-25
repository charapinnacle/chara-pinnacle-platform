"use client";

import { useState } from "react";
import { FormButton } from "@/components/forms/form-button";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { changeMemberRole, removeMember } from "@/lib/actions/team";
import { orgTeamMessages } from "@/lib/i18n/messages/company/org-team";
import { useLang } from "@/lib/i18n/use-lang";
import type { InvitableRole } from "@/lib/validation/team";

type MemberActionsProps = { slug: string; userId: string; name: string; role: InvitableRole };

export function MemberActions({ slug, userId, name, role }: MemberActionsProps) {
  const [confirming, setConfirming] = useState(false);
  const t = orgTeamMessages(useLang());
  const roleCall = useActionCall(t.couldNotChangeRole);
  const removeCall = useActionCall(t.couldNotRemove);
  const target = role === "member" ? "admin" : "member";

  return (
    <div className="flex flex-wrap gap-2">
      <FormButton
        type="button"
        variant="secondary"
        busy={roleCall.pending}
        onClick={() =>
          roleCall.run(
            () => changeMemberRole({ slug, userId, role: target }),
            target === "admin" ? t.nowAdmin(name) : t.nowMember(name),
          )
        }
      >
        {target === "admin" ? t.makeAdmin : t.makeMember}
        <span className="sr-only normal-case">{t.forName(name)}</span>
      </FormButton>
      <FormButton type="button" variant="secondary" onClick={() => setConfirming(true)}>
        {t.remove}
        <span className="sr-only normal-case">{t.removeName(name)}</span>
      </FormButton>
      <ModalDialog open={confirming} onClose={() => setConfirming(false)} title={t.removeTitle(name)}>
        <p className="text-body leading-relaxed">{t.removeBody(name)}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={() => setConfirming(false)}>
            {t.cancel}
          </FormButton>
          <FormButton
            type="button"
            variant="destructive"
            busy={removeCall.pending}
            onClick={() => removeCall.run(() => removeMember({ slug, userId }), t.removed(name), () => setConfirming(false))}
          >
            {t.removeMember}
          </FormButton>
        </div>
      </ModalDialog>
    </div>
  );
}
