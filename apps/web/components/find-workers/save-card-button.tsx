"use client";

import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { setSavedWorkerCard } from "@/lib/actions/find-workers";
import { findWorkersButtonsMessages } from "@/lib/i18n/messages/network/find-workers-buttons";
import { useLang } from "@/lib/i18n/use-lang";

type SaveCardButtonProps = {
  slug: string;
  cardId: string;
  requirementId: string | null;
  saved: boolean;
  // Names the card for assistive technology, which hears many Save buttons on one page.
  cardLabel: string;
};

// Save or Remove of one card, for the requirement the search was opened from or for the organisation (FR-Q2 AC12).
export function SaveCardButton({ slug, cardId, requirementId, saved, cardLabel }: SaveCardButtonProps) {
  const t = findWorkersButtonsMessages(useLang());
  const { pending, run } = useActionCall(saved ? t.notRemoved : t.notSaved);
  const text = saved ? t.removeFromSaved : requirementId ? t.saveForRequirement : t.save;
  return (
    <FormButton
      type="button"
      variant="secondary"
      className="w-auto"
      aria-busy={pending || undefined}
      aria-label={`${text}: ${cardLabel}`}
      onClick={() => {
        if (!pending) run(() => setSavedWorkerCard({ slug, cardId, requirementId, saved: !saved }), saved ? t.removed : t.saved);
      }}
    >
      {text}
    </FormButton>
  );
}
