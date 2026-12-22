"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { revokeRole } from "@/lib/actions/admin-staff";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { staffMessages } from "@/lib/i18n/messages/admin/staff";
import { rich } from "@/lib/i18n/rich";
import { useLang } from "@/lib/i18n/use-lang";
import { revokeFormSchema, type PlatformRole } from "@/lib/validation/admin";
import type * as z from "zod";

type RevokeValues = z.input<ReturnType<typeof revokeFormSchema>>;

const REASON_ID = "revoke-reason";

type RevokeRoleDialogProps = { userId: string; role: PlatformRole; roleLabel: string; person: string };

export function RevokeRoleDialog(props: RevokeRoleDialogProps) {
  const [open, setOpen] = useState(false);
  const t = staffMessages(useLang()).revoke;

  return (
    <>
      <FormButton type="button" variant="secondary" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {rich(t.open(props.roleLabel, props.person), { hidden: (chunk) => <span className="sr-only normal-case">{chunk}</span> })}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.title}>
        <Form {...props} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function Form({ userId, role, roleLabel, person, onClose }: RevokeRoleDialogProps & { onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = staffMessages(lang).revoke;
  const common = adminMessages(lang);
  const form = useForm<RevokeValues>({
    resolver: zodResolver(revokeFormSchema(lang)),
    defaultValues: { reason: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });

  function onSubmit(values: RevokeValues) {
    return submit(
      () => revokeRole({ ...values, userId, role }),
      (result) => {
        if (!result.done) return;
        onClose();
        toast({ title: t.done });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <p className="text-body">{rich(t.notice(person, roleLabel), { person: (chunk) => <span dir="ltr">{chunk}</span> })}</p>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ reason: REASON_ID }} />
      <TextareaField control={control} name="reason" id={REASON_ID} label={common.reason} description={common.reasonAuditHint} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {common.cancel}
        </FormButton>
        <FormButton type="submit" variant="destructive" busy={formState.isSubmitting}>
          {t.submit}
        </FormButton>
      </div>
    </form>
  );
}
