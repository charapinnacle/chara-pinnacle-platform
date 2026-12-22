"use client";

import { useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import type { PassportResult } from "@/lib/actions/passport";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { useLang } from "@/lib/i18n/use-lang";

type ConfirmRemoveButtonProps = { name: string; removed: string; remove: () => Promise<PassportResult> };

// An entry with several fields is removed only after the candidate confirms (FR-Q4 AC8); a one-value item uses RemoveButton.
export function ConfirmRemoveButton({ name, removed, remove }: ConfirmRemoveButtonProps) {
  const [open, setOpen] = useState(false);
  const t = passportCommonMessages(useLang());
  const { pending, run } = useActionCall(t.couldNotRemove);
  return (
    <>
      <FormButton type="button" variant="secondary" onClick={() => setOpen(true)}>
        {t.remove}<span className="sr-only normal-case"> {name}</span>
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.removeQuestion(name)}>
        <p className="text-body">{t.removedFromPassport}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" onClick={() => setOpen(false)}>
            {t.cancel}
          </FormButton>
          <FormButton type="button" variant="destructive" busy={pending} onClick={() => run(remove, removed, () => setOpen(false))}>
            {t.remove}
          </FormButton>
        </div>
      </ModalDialog>
    </>
  );
}
