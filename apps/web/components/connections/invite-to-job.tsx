"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { SelectField } from "@/components/forms/select-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { inviteToJob } from "@/lib/actions/connection-actions";
import { characterCount } from "@/lib/i18n/character-count";
import { connectionFormsMessages } from "@/lib/i18n/messages/network/connections-forms";
import { useLang } from "@/lib/i18n/use-lang";
import { characters } from "@/lib/utils";
import {
  NOTE_MAX,
  jobInvitationFormSchema,
  type JobInvitationFormInput,
  type JobInvitationFormOutput,
} from "@/lib/validation/connection-actions";

const IDS = { jobId: "invite-job", body: "invite-body" };

type InviteToJobProps = {
  slug: string;
  // The conversation with the worker, or the accepted contact request whose conversation is opened first.
  target: { conversationId: string } | { contactRequestId: string };
  // Names the worker for assistive technology; a Find Workers page holds many such buttons.
  workerLabel: string;
  vacancies: readonly { id: string; title: string }[];
};

// "Invite to job" (FR-P2 AC4; SOP step Invite to job): an invitation to apply to one of the organisation's open vacancies,
// sent as a typed message in the conversation with the worker, who then sees an Apply button.
export function InviteToJob(props: InviteToJobProps) {
  const t = connectionFormsMessages(useLang()).invite;
  const [open, setOpen] = useState(false);
  if (props.vacancies.length === 0) return null;
  return (
    <>
      {/* One label: a visually hidden span is a separate box, so the name would read "Invite to job : name". */}
      <FormButton
        type="button"
        variant="secondary"
        className="w-full sm:w-auto"
        aria-label={t.buttonLabel(props.workerLabel)}
        onClick={() => setOpen(true)}
      >
        {t.button}
      </FormButton>
      <ModalDialog open={open} onClose={() => setOpen(false)} title={t.title}>
        <InviteForm {...props} onClose={() => setOpen(false)} />
      </ModalDialog>
    </>
  );
}

function InviteForm({ slug, target, vacancies, onClose }: InviteToJobProps & { onClose: () => void }) {
  const lang = useLang();
  const messages = connectionFormsMessages(lang);
  const t = messages.invite;
  const router = useRouter();
  const pathname = usePathname();
  const form = useForm<JobInvitationFormInput, undefined, JobInvitationFormOutput>({
    resolver: zodResolver(jobInvitationFormSchema(lang)),
    defaultValues: { jobId: "", body: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });
  const length = characters(useWatch({ control, name: "body" }));

  function onSubmit(values: JobInvitationFormOutput) {
    return submit(
      () => inviteToJob(slug, target, values, pathname),
      (result) => {
        if (!result.done) return;
        onClose();
        toast({ title: t.sentTitle, description: t.sentDescription });
        if (result.done.href === pathname) router.refresh();
        else router.push(result.done.href);
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={IDS} />
      <p className="text-body leading-relaxed">{t.intro}</p>
      <SelectField
        control={control}
        name="jobId"
        id={IDS.jobId}
        label={t.vacancy}
        placeholder={t.vacancyPlaceholder}
        options={vacancies.map(({ id, title }) => ({ value: id, label: title }))}
      />
      <TextareaField
        control={control}
        name="body"
        id={IDS.body}
        label={messages.messageOptional}
        description={characterCount(length, NOTE_MAX, lang)}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {messages.cancel}
        </FormButton>
        <FormButton type="submit" busy={formState.isSubmitting}>
          {t.submit}
        </FormButton>
      </div>
    </form>
  );
}
