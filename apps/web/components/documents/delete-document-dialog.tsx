"use client";

import { useEffect, useState } from "react";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { deleteDocument } from "@/lib/actions/documents";
import { fetchShareCount } from "@/lib/documents/fetch-documents";
import { shareWarning } from "@/lib/documents/presentation";
import { documentMessages } from "@/lib/i18n/messages/worker/documents";
import { useLang } from "@/lib/i18n/use-lang";

type DeleteDocumentDialogProps = { id: string; title: string; open: boolean; onClose: () => void; onDeleted: () => void };

// undefined while the count is being read, null when it could not be read.
type Shares = number | null | undefined;

function DeleteBody({ id, onClose, onDeleted }: Omit<DeleteDocumentDialogProps, "title" | "open">) {
  const lang = useLang();
  const t = documentMessages(lang);
  const [shares, setShares] = useState<Shares>(undefined);
  const remove = useActionCall(t.couldNotDelete);

  useEffect(() => {
    let current = true;
    fetchShareCount(id).then(
      (count) => {
        if (current) setShares(count);
      },
      () => {
        if (!current) return;
        setShares(null);
        toastNetworkError(t.couldNotCheckShares);
      },
    );
    return () => {
      current = false;
    };
  }, [id, t.couldNotCheckShares]);

  const warning = shares === undefined ? null : shareWarning(shares, lang);
  return (
    <>
      <p className="text-body leading-relaxed">{t.removedNotice}</p>
      {shares === undefined ? <LoadingSkeleton rows={1} /> : null}
      {warning ? (
        <p role="alert" className="text-body leading-relaxed font-medium">
          {warning}
        </p>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" className="w-full" onClick={onClose}>
          {t.cancel}
        </FormButton>
        <FormButton
          type="button"
          variant="destructive"
          disabled={shares === undefined}
          busy={remove.pending}
          onClick={() =>
            remove.run(
              () => deleteDocument(id),
              t.deleted,
              () => {
                onClose();
                onDeleted();
              },
            )
          }
        >
          {t.deleteDocument}
        </FormButton>
      </div>
    </>
  );
}

export function DeleteDocumentDialog({ id, title, open, onClose, onDeleted }: DeleteDocumentDialogProps) {
  const t = documentMessages(useLang());
  return (
    <ModalDialog open={open} onClose={onClose} title={t.deleteTitle(title)}>
      <DeleteBody id={id} onClose={onClose} onDeleted={onDeleted} />
    </ModalDialog>
  );
}
