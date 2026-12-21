"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { changeStanding } from "@/lib/actions/admin-moderation";
import { suspensionsMessages } from "@/lib/i18n/messages/admin/suspensions";
import { useLang } from "@/lib/i18n/use-lang";
import { moderationFormSchemaIn, type ModerationForm as ModerationValues } from "@/lib/validation/admin";

type ModerationFormProps = { target: "user" | "organization"; id: string; standing: "active" | "suspended" };

const REASON_ID = "moderation-reason";

export function ModerationForm({ target, id, standing }: ModerationFormProps) {
  const router = useRouter();
  const lang = useLang();
  const t = suspensionsMessages(lang);
  const form = useForm<ModerationValues>({
    resolver: zodResolver(moderationFormSchemaIn(lang)),
    defaultValues: { reason: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, reset } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.notSaved });
  const suspending = standing === "active";
  const label = suspending ? t.buttons[target].suspend : t.buttons[target].reinstate;

  function onSubmit(values: ModerationValues) {
    return submit(
      () => changeStanding({ ...values, target, id, to: suspending ? "suspended" : "active" }),
      (result) => {
        if (!result.done) return;
        reset();
        toast({ title: suspending ? t.done[target].suspended : t.done[target].reinstated });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ reason: REASON_ID }} />
      <TextareaField
        control={control}
        name="reason"
        id={REASON_ID}
        label={t.statement}
        description={suspending ? t.suspendHint : t.reinstateHint}
      />
      <div>
        <FormButton type="submit" variant={suspending ? "destructive" : "primary"} busy={formState.isSubmitting} className="w-full sm:w-auto">
          {label}
        </FormButton>
      </div>
    </form>
  );
}
