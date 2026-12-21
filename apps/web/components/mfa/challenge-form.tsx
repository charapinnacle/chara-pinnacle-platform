"use client";

import { CodeForm } from "@/components/mfa/code-form";
import { answerChallenge } from "@/lib/actions/mfa";
import { BRAND_NAME } from "@/lib/brand";
import { mfaMessages } from "@/lib/i18n/messages/auth/mfa";
import { useLang } from "@/lib/i18n/use-lang";

type ChallengeFormProps = { devices: readonly { id: string; name: string }[]; next?: string };

export function ChallengeForm({ devices, next }: ChallengeFormProps) {
  const t = mfaMessages(useLang());
  return (
    <CodeForm
      id="mfa-code"
      description={t.challengeDescription(BRAND_NAME)}
      submitLabel={t.verifyAndContinue}
      busyLabel={t.verifying}
      failureTitle={t.couldNotVerify}
      devices={devices}
      onSubmit={(values) => answerChallenge({ ...values, next })}
    />
  );
}
