"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { InputField, TextareaField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { grantRole } from "@/lib/actions/admin-staff";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { staffMessages } from "@/lib/i18n/messages/admin/staff";
import { useLang } from "@/lib/i18n/use-lang";
import { grantFormSchema, type GrantForm, type GrantOutput } from "@/lib/validation/admin";

const ids = { email: "grant-email", role: "grant-role", reason: "grant-reason" } as const;

export function GrantRoleDialog() {
  const [open, setOpen] = useState(false);
  const t = staffMessages(useLang()).grant;

  return (
    <>
      <FormButton type="button" className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {t.open}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.title}>
        <Form onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function Form({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = staffMessages(lang).grant;
  const common = adminMessages(lang);
  const roleOptions = Object.entries(common.roles).map(([value, label]) => ({ value, label }));
  const form = useForm<GrantForm, unknown, GrantOutput>({
    resolver: zodResolver(grantFormSchema(lang)),
    defaultValues: { email: "", role: "", reason: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });

  function onSubmit(values: GrantOutput) {
    return submit(
      () => grantRole(values),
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
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={ids} />
      <InputField control={control} name="email" id={ids.email} label={t.email} type="email" autoComplete="off" />
      <SelectField control={control} name="role" id={ids.role} label={t.role} placeholder={t.chooseRole} options={roleOptions} />
      <TextareaField control={control} name="reason" id={ids.reason} label={common.reason} description={common.reasonAuditHint} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {common.cancel}
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {t.submit}
        </FormButton>
      </div>
    </form>
  );
}
