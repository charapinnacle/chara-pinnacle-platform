"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useState } from "react";
import { FormButton } from "@/components/forms/form-button";
import { useActionCall } from "@/components/feedback/use-action-call";
import { setSavedJob } from "@/lib/actions/saved-jobs";
import { jobActionMessages } from "@/lib/i18n/messages/public/jobs-actions";
import { useLang } from "@/lib/i18n/use-lang";

type SaveJobButtonProps = { jobId: string; title: string; saved: boolean };

// Not disabled while a call runs: a disabled button loses the focus of a keyboard user, so a press that arrives
// meanwhile is ignored. The state changes only once the database has confirmed it.
export function SaveJobButton({ jobId, title, saved: initiallySaved }: SaveJobButtonProps) {
  const t = jobActionMessages(useLang());
  const [saved, setSaved] = useState(initiallySaved);
  const { pending, run } = useActionCall(t.notChanged);

  function toggle() {
    if (pending) return;
    const next = !saved;
    run(
      async () => {
        const result = await setSavedJob(jobId, next);
        if (!result.message) setSaved(next);
        return result;
      },
      next ? t.savedToast : t.removedToast,
    );
  }

  const Icon = saved ? BookmarkCheck : Bookmark;
  return (
    <FormButton
      type="button"
      variant="secondary"
      className="w-auto"
      aria-busy={pending || undefined}
      aria-pressed={saved}
      aria-label={`${saved ? t.saved : t.saveJob}: ${title}`}
      onClick={toggle}
    >
      <Icon aria-hidden className="size-4" />
      {saved ? t.saved : t.saveJob}
    </FormButton>
  );
}
