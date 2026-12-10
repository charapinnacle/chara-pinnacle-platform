"use client";

import { useForm } from "react-hook-form";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { CodeForm } from "@/components/mfa/code-form";
import { confirmPasskey, PASSKEY_NOT_CONFIRMED } from "@/components/mfa/passkey";
import { answerChallenge, finishPasskeyChallenge } from "@/lib/actions/mfa";
import type { FactorType } from "@/lib/dal/mfa";
import { BRAND_NAME } from "@/lib/brand";

type Device = { id: string; name: string; type: FactorType };
type ChallengeFormProps = { devices: readonly Device[]; next?: string };

export function ChallengeForm({ devices, next }: ChallengeFormProps) {
  const passkeys = devices.filter((device) => device.type === "webauthn");
  const apps = devices.filter((device) => device.type === "totp");
  return (
    <div className="grid gap-6">
      {passkeys.map((passkey) => (
        <PasskeyChallenge
          key={passkey.id}
          factorId={passkey.id}
          label={passkeys.length > 1 ? `Use your passkey "${passkey.name}"` : "Use your passkey"}
          primary={apps.length === 0}
          next={next}
        />
      ))}
      {apps.length > 0 ? (
        <CodeForm
          id="mfa-code"
          description={`Open your authenticator app and enter the 6-digit code it shows for ${BRAND_NAME}.`}
          submitLabel="Verify and continue"
          busyLabel="Verifying..."
          failureTitle="Could not verify the code"
          devices={apps}
          onSubmit={(values) => answerChallenge({ ...values, next })}
        />
      ) : null}
    </div>
  );
}

type PasskeyChallengeProps = { factorId: string; label: string; primary: boolean; next?: string };

function PasskeyChallenge({ factorId, label, primary, next }: PasskeyChallengeProps) {
  const form = useForm();
  const { formState, handleSubmit } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: "Could not verify the passkey" });
  const message = formState.errors.root?.server?.message;

  async function confirm(): Promise<{ message?: string } | undefined> {
    if (!(await confirmPasskey(factorId))) return { message: PASSKEY_NOT_CONFIRMED };
    return finishPasskeyChallenge({ next });
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={(event) => handleSubmit(() => submit(confirm))(event)}>
      {message ? (
        <Notice tone="error" role="alert">
          {message}
        </Notice>
      ) : null}
      <FormButton fullWidth type="submit" variant={primary ? "primary" : "secondary"} busy={formState.isSubmitting}>
        {formState.isSubmitting ? "Waiting for your passkey..." : label}
      </FormButton>
    </form>
  );
}
