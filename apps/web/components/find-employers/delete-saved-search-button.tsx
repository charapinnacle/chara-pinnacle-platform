"use client";

import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { deleteSavedSearch } from "@/lib/actions/find-employers";
import { findEmployersSearchMessages } from "@/lib/i18n/messages/network/find-employers-search";
import { useLang } from "@/lib/i18n/use-lang";

export function DeleteSavedSearchButton({ slug, id, label }: { slug: string; id: string; label: string }) {
  const t = findEmployersSearchMessages(useLang());
  const { pending, run } = useActionCall(t.notDeleted);
  return (
    <FormButton
      type="button"
      variant="secondary"
      className="w-auto"
      aria-busy={pending || undefined}
      aria-label={t.deleteLabel(label)}
      onClick={() => {
        if (!pending) run(() => deleteSavedSearch(slug, id), t.deleted);
      }}
    >
      {t.delete}
    </FormButton>
  );
}
