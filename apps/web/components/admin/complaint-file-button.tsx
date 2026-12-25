"use client";

import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { openComplaintFile } from "@/lib/actions/admin-reports";
import { reportDecisionMessages } from "@/lib/i18n/messages/admin/report-decision";
import { useLang } from "@/lib/i18n/use-lang";

// Opens a checked file of a complaint through the broker: a 60-second link, and the opening is audited.
export function ComplaintFileButton({ fileId, fileName }: { fileId: string; fileName: string }) {
  const t = reportDecisionMessages(useLang());
  const open = useActionCall(t.fileFailure);
  return (
    <FormButton
      type="button"
      variant="secondary"
      className="w-auto"
      busy={open.pending}
      onClick={() =>
        open.run(async () => {
          const result = await openComplaintFile(fileId);
          if (result.url) window.location.assign(result.url);
          return result;
        }, t.fileOpening)
      }
    >
      {t.open}
      <span className="sr-only"> {fileName}</span>
    </FormButton>
  );
}
