"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { DetailList } from "@/components/layout/detail-list";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { moderateJob } from "@/lib/actions/admin-moderation";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { vacancyModerationMessages } from "@/lib/i18n/messages/admin/vacancy-moderation";
import { useLang } from "@/lib/i18n/use-lang";
import { moderationFormSchemaIn, type ModerationForm } from "@/lib/validation/admin";

type Action = "hide" | "unhide";

type ModerateJobDialogProps = { id: string; title: string; organizationName: string; action: Action };

const REASON_ID = "moderate-job-reason";

export function ModerateJobDialog(props: ModerateJobDialogProps) {
  const [open, setOpen] = useState(false);
  const { action } = props;
  const words = vacancyModerationMessages(useLang()).dialog[action];

  return (
    <>
      <FormButton type="button" variant={action === "hide" ? "destructive" : "secondary"} className="w-full sm:w-auto" onClick={() => setOpen(true)}>
        {words.open}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={words.title}>
        <Form {...props} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function Form({ id, title, organizationName, action, onClose }: ModerateJobDialogProps & { onClose: () => void }) {
  const router = useRouter();
  const lang = useLang();
  const t = vacancyModerationMessages(lang);
  const words = t.dialog[action];
  const form = useForm<ModerationForm>({
    resolver: zodResolver(moderationFormSchemaIn(lang)),
    defaultValues: { reason: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.notSaved });

  function onSubmit(values: ModerationForm) {
    return submit(
      () => moderateJob({ ...values, id, action }),
      (result) => {
        if (!result.done) return;
        onClose();
        toast({ title: words.done });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ reason: REASON_ID }} />
      <DetailList items={[{ label: t.vacancy, value: title }, { label: t.details.organisation, value: organizationName }]} />
      <TextareaField control={control} name="reason" id={REASON_ID} label={t.statement} description={words.description} />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {adminMessages(lang).cancel}
        </FormButton>
        <FormButton type="submit" variant={action === "hide" ? "destructive" : "primary"} busy={formState.isSubmitting}>
          {words.confirm}
        </FormButton>
      </div>
    </form>
  );
}
