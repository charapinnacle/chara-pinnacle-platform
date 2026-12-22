"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { cancelAccountDeletion, requestAccountDeletion } from "@/lib/actions/account-closure";
import type { DeletionStatus } from "@/lib/dal/account-closure";
import { formatDate } from "@/lib/i18n/format";
import { accountClosureMessages } from "@/lib/i18n/messages/worker/account-closure";
import { useLang } from "@/lib/i18n/use-lang";

export function DeleteAccount({ requestedAt, erasesOn, canCancel, coolingOffDays }: DeletionStatus) {
  const lang = useLang();
  const t = accountClosureMessages(lang);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const request = useActionCall(t.couldNotRequest);
  const cancel = useActionCall(t.couldNotCancel);
  const banner = useRef<HTMLDivElement>(null);
  const focusBanner = useRef(false);

  useEffect(() => {
    if (requestedAt && focusBanner.current) {
      focusBanner.current = false;
      banner.current?.focus();
    }
  }, [requestedAt]);

  if (requestedAt && erasesOn) {
    return (
      <div className="grid gap-4">
        <Notice ref={banner} tabIndex={-1} tone="info" role="status" className="outline-none">
          {t.requested(formatDate(requestedAt, lang), formatDate(erasesOn, lang))}
          {canCancel ? null : ` ${t.inProgress}`}
        </Notice>
        {canCancel ? (
          <FormButton
            type="button"
            variant="secondary"
            className="w-full sm:w-auto"
            busy={cancel.pending}
            onClick={() => cancel.run(cancelAccountDeletion, t.cancelled, () => router.refresh())}
          >
            {t.cancelDeletion}
          </FormButton>
        ) : null}
      </div>
    );
  }

  function close() {
    setOpen(false);
  }

  return (
    <>
      <FormButton type="button" variant="secondary" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {t.deleteAccount}
      </FormButton>
      <ModalDialog open={open} onClose={close} title={t.confirmTitle}>
        <p className="text-body leading-relaxed">{t.confirmBody(coolingOffDays)}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={close}>
            {t.cancel}
          </FormButton>
          <FormButton
            type="button"
            variant="destructive"
            busy={request.pending}
            onClick={() =>
              request.run(requestAccountDeletion, t.requestedToast, () => {
                focusBanner.current = true;
                close();
                router.refresh();
              })
            }
          >
            {t.requestDeletion}
          </FormButton>
        </div>
      </ModalDialog>
    </>
  );
}
