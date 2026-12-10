"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { Notice } from "@/components/forms/notice";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { EnrolmentForm } from "@/components/mfa/enrolment-form";
import { PASSKEY_NOT_ADDED, registerPasskey } from "@/components/mfa/passkey";
import { finishPasskeyEnrolment, preparePasskeyEnrolment, startFactorEnrolment } from "@/lib/actions/mfa";
import type { Enrolment } from "@/lib/dal/mfa";
import {
  BACKUP_FACTOR_NAME,
  enrolmentStartSchema,
  FIRST_FACTOR_NAME,
  PASSKEY_FACTOR_NAME,
  type EnrolmentStartInput,
} from "@/lib/validation/mfa";

type EnrolmentStartFormProps = { first?: boolean; next?: string };
type PasskeyResult = { errors?: Record<string, string>; message?: string; added?: true };

// Auth creates the factor and its secret when the form is submitted, never when the page renders, so a reload or a
// crawler cannot replace the secret of a QR code the user has already scanned. A passkey is offered first and an
// authenticator app second (D93); the first factor is named after its kind, as its name field is not shown.
export function EnrolmentStartForm({ first = false, next }: EnrolmentStartFormProps) {
  const router = useRouter();
  const [enrolment, setEnrolment] = useState<Enrolment | null>(null);
  const [method, setMethod] = useState<"passkey" | "app">("passkey");
  const form = useForm<EnrolmentStartInput>({
    resolver: zodResolver(enrolmentStartSchema),
    defaultValues: { name: first ? FIRST_FACTOR_NAME : BACKUP_FACTOR_NAME },
  });
  const { control, formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: "Could not start the setup" });
  const serverMessage = formState.errors.root?.server?.message;
  const busy = formState.isSubmitting;

  if (enrolment) return <EnrolmentForm enrolment={enrolment} next={next} />;

  function startApp(values: EnrolmentStartInput) {
    return submit(
      () => startFactorEnrolment(values),
      (result) => {
        if (result.enrolment) setEnrolment(result.enrolment);
      },
    );
  }

  async function addPasskey(values: EnrolmentStartInput): Promise<PasskeyResult | undefined> {
    const name = first ? PASSKEY_FACTOR_NAME : values.name;
    const prepared = await preparePasskeyEnrolment({ name });
    if (!prepared.ready) return prepared;
    if (!(await registerPasskey(name))) return { message: PASSKEY_NOT_ADDED };
    return first ? finishPasskeyEnrolment({ next }) : { added: true };
  }

  function startPasskey(values: EnrolmentStartInput) {
    return submit(
      () => addPasskey(values),
      (result) => {
        if (!result.added) return;
        toast({ title: "Passkey added" });
        router.refresh();
      },
    );
  }

  // The passkey is the form's submit button, so on a phone the onboarding layout keeps it at the foot of the screen.
  return (
    <form
      noValidate
      className="grid gap-6"
      onSubmit={(event) => {
        setMethod("passkey");
        return handleSubmit(startPasskey)(event);
      }}
    >
      {serverMessage ? (
        <Notice tone="error" role="alert">
          {serverMessage}
        </Notice>
      ) : null}
      {first ? null : (
        <InputField
          control={control}
          name="name"
          id="mfa-backup-name"
          label="Device name"
          description="Up to 32 characters, for example the name of your second phone."
          autoComplete="off"
        />
      )}
      <FormButton
        fullWidth
        type="submit"
        variant={first ? "primary" : "secondary"}
        busy={busy && method === "passkey"}
        disabled={busy}
      >
        {busy && method === "passkey" ? "Waiting for your passkey..." : first ? "Use a passkey" : "Add a passkey"}
      </FormButton>
      <FormButton
        fullWidth
        type="button"
        variant="secondary"
        busy={busy && method === "app"}
        disabled={busy}
        onClick={(event) => {
          setMethod("app");
          return handleSubmit(startApp)(event);
        }}
      >
        {busy && method === "app" ? "Starting..." : first ? "Use an authenticator app instead" : "Add an authenticator app"}
      </FormButton>
    </form>
  );
}
