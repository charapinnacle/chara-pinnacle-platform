"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { EnrolmentForm } from "@/components/mfa/enrolment-form";
import { startFactorEnrolment } from "@/lib/actions/mfa";
import type { Enrolment } from "@/lib/dal/mfa";
import { mfaMessages } from "@/lib/i18n/messages/auth/mfa";
import { authErrorMessages } from "@/lib/i18n/messages/auth/validation";
import { useLang } from "@/lib/i18n/use-lang";
import { enrolmentStartSchema, type EnrolmentStartInput } from "@/lib/validation/mfa";

type EnrolmentStartFormProps = { first?: boolean; next?: string };

// Auth creates the factor and its secret when the form is submitted, never when the page renders, so a reload or a
// crawler cannot replace the secret of a QR code the user has already scanned.
export function EnrolmentStartForm({ first = false, next }: EnrolmentStartFormProps) {
  const lang = useLang();
  const t = mfaMessages(lang);
  const names = authErrorMessages(lang);
  const [enrolment, setEnrolment] = useState<Enrolment | null>(null);
  const form = useForm<EnrolmentStartInput>({
    resolver: zodResolver(enrolmentStartSchema(lang)),
    defaultValues: { name: first ? names.firstFactorName : names.backupFactorName },
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.couldNotStart });
  const serverMessage = formState.errors.root?.server?.message;

  if (enrolment) return <EnrolmentForm enrolment={enrolment} next={next} />;

  function start(values: EnrolmentStartInput) {
    return submit(
      () => startFactorEnrolment(values),
      (result) => {
        if (result.enrolment) setEnrolment(result.enrolment);
      },
    );
  }

  return (
    <form noValidate className="grid gap-6" onSubmit={(event) => handleSubmit(start)(event)}>
      {serverMessage ? (
        <Notice tone="error" role="alert">
          {serverMessage}
        </Notice>
      ) : null}
      {first ? (
        <p className="text-body leading-relaxed text-pretty">{t.firstIntro}</p>
      ) : (
        <InputField
          control={control}
          name="name"
          id="mfa-backup-name"
          label={t.deviceName}
          description={t.deviceNameDescription}
          autoComplete="off"
        />
      )}
      <FormButton fullWidth type="submit" variant={first ? "primary" : "secondary"} busy={formState.isSubmitting}>
        {formState.isSubmitting ? t.starting : first ? t.showQr : t.addBackup}
      </FormButton>
    </form>
  );
}
