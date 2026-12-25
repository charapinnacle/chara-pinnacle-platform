"use client";

import { FormButton } from "@/components/forms/form-button";
import { useActionCall } from "@/components/feedback/use-action-call";
import type { PassportResult } from "@/lib/actions/passport";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { useLang } from "@/lib/i18n/use-lang";

type RemoveButtonProps = { name: string; removed: string; remove: () => Promise<PassportResult> };

export function RemoveButton({ name, removed, remove }: RemoveButtonProps) {
  const t = passportCommonMessages(useLang());
  const { pending, run } = useActionCall(t.couldNotRemove);
  return (
    <FormButton type="button" variant="secondary" busy={pending} onClick={() => run(remove, removed)}>
      {t.remove}<span className="sr-only normal-case"> {name}</span>
    </FormButton>
  );
}
