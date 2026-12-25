"use client";

import { useRouter } from "next/navigation";
import { FormButton } from "@/components/forms/form-button";
import { useActionCall } from "@/components/feedback/use-action-call";
import { legalAdminMessages } from "@/lib/i18n/messages/admin/legal";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { useLang } from "@/lib/i18n/use-lang";

// The file is saved from here so that a refusal is a toast and the page stays on the screen. A redirect means the
// session needs a step again: the page is read again and its guards take over.
export function LegalExportButton({ href }: { href: string }) {
  const router = useRouter();
  const lang = useLang();
  const t = legalAdminMessages(lang);
  const call = useActionCall(t.exportFailed);

  function exportVersions() {
    call.run(async () => {
      const response = await fetch(href, { redirect: "manual" });
      if (response.type === "opaqueredirect") {
        router.refresh();
        return { silent: true };
      }
      if (!response.ok) return { message: errorMessages(lang).genericFailure };
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = /filename="([^"]+)"/.exec(response.headers.get("content-disposition") ?? "")?.[1] ?? "legal-documents.json";
      link.click();
      URL.revokeObjectURL(url);
      return {};
    }, t.exported);
  }

  return (
    <FormButton type="button" variant="secondary" className="w-auto" busy={call.pending} onClick={exportVersions}>
      {t.exportAll}
    </FormButton>
  );
}
