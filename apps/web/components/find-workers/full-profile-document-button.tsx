"use client";

import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { openFullProfileDocument } from "@/lib/actions/full-profile";
import { findWorkersButtonsMessages } from "@/lib/i18n/messages/network/find-workers-buttons";
import { useLang } from "@/lib/i18n/use-lang";

// Each press asks for a new 60-second link and makes the browser save the file; the worker sees the download in the
// access log.
export function FullProfileDocumentButton({ slug, cardId, documentId, title }: { slug: string; cardId: string; documentId: string; title: string }) {
  const t = findWorkersButtonsMessages(useLang());
  const open = useActionCall(t.documentNotOpened);
  return (
    <FormButton
      type="button"
      variant="secondary"
      busy={open.pending}
      className="w-auto"
      onClick={() =>
        open.run(async () => {
          const result = await openFullProfileDocument(slug, cardId, documentId);
          if (result.url) window.location.assign(result.url);
          return result;
        }, t.downloadStarting)
      }
    >
      {t.download}
      <span className="sr-only normal-case"> {title}</span>
    </FormButton>
  );
}
