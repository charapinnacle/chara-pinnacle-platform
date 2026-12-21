"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { FormButton } from "@/components/forms/form-button";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import type { StageChangeProps } from "@/components/applicants/stage-change-form";
import { applicantsBoardMessages } from "@/lib/i18n/messages/company/applicants-board";
import { useLang } from "@/lib/i18n/use-lang";

// The form (React Hook Form, the resolver and the schema) is fetched when the dialog first opens, not with the page.
const StageChangeForm = dynamic(
  () => import("@/components/applicants/stage-change-form").then((module) => module.StageChangeForm),
  { ssr: false, loading: () => <LoadingSkeleton rows={2} /> },
);

type StageChangeDialogProps = StageChangeProps & { open: boolean; onClose: () => void; title?: string };

export function StageChangeDialog({ open, onClose, title, ...props }: StageChangeDialogProps) {
  const t = applicantsBoardMessages(useLang());
  return (
    <ModalDialog open={open} onClose={onClose} title={title ?? t.changeStage}>
      <StageChangeForm {...props} onClose={onClose} />
    </ModalDialog>
  );
}

export function StageChange(props: StageChangeProps) {
  const [open, setOpen] = useState(false);
  const t = applicantsBoardMessages(useLang());
  return (
    <>
      <FormButton type="button" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {t.changeStage}
      </FormButton>
      <StageChangeDialog {...props} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
