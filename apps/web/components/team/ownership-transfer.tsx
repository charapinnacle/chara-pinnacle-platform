"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { useActionCall } from "@/components/feedback/use-action-call";
import { acceptOwnershipTransfer, cancelOwnershipTransfer, transferOwnership } from "@/lib/actions/team";
import { orgTeamMessages } from "@/lib/i18n/messages/company/org-team";
import { useLang } from "@/lib/i18n/use-lang";
import { transferFormSchema, type TransferFormInput } from "@/lib/validation/team";

type Candidate = { value: string; label: string };

export function TransferOwnership({ slug, candidates }: { slug: string; candidates: readonly Candidate[] }) {
  const [open, setOpen] = useState(false);
  const t = orgTeamMessages(useLang());
  return (
    <>
      <FormButton type="button" variant="secondary" onClick={() => setOpen(true)}>
        {t.transferOwnership}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.transferOwnership}>
        <TransferForm slug={slug} candidates={candidates} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function TransferForm({ slug, candidates, onClose }: { slug: string; candidates: readonly Candidate[]; onClose: () => void }) {
  const lang = useLang();
  const t = orgTeamMessages(lang);
  const form = useForm<TransferFormInput>({
    resolver: zodResolver(transferFormSchema(lang)),
    defaultValues: { userId: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.couldNotStart });

  function onSubmit({ userId }: TransferFormInput) {
    const name = candidates.find((candidate) => candidate.value === userId)?.label ?? t.theNewOwner;
    return submit(
      () => transferOwnership({ slug, userId }),
      (result) => {
        onClose();
        if (result.message) {
          toastError(t.couldNotStart, result.message);
          return;
        }
        toast({ title: t.waitingFor(name), description: t.nothingChanges });
      },
    );
  }

  return (
    <form noValidate className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      <p className="text-body leading-relaxed">{t.transferIntro}</p>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ userId: "transfer-user" }} />
      <SelectField
        control={control}
        name="userId"
        id="transfer-user"
        label={t.newOwner}
        placeholder={t.chooseMember}
        options={candidates}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" className="w-full" onClick={onClose}>
          {t.cancel}
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {formState.isSubmitting ? t.starting : t.start}
        </FormButton>
      </div>
    </form>
  );
}

export function TransferResponse({ slug, mode }: { slug: string; mode: "cancel" | "accept" }) {
  const t = orgTeamMessages(useLang());
  const { pending, run } = useActionCall(mode === "cancel" ? t.couldNotCancel : t.couldNotConfirm);
  return mode === "cancel" ? (
    <FormButton type="button" variant="secondary" busy={pending} onClick={() => run(() => cancelOwnershipTransfer(slug), t.cancelled)}>
      {t.cancelTransfer}
    </FormButton>
  ) : (
    <FormButton type="button" busy={pending} onClick={() => run(() => acceptOwnershipTransfer(slug), t.nowOwner)}>
      {t.becomeOwner}
    </FormButton>
  );
}
