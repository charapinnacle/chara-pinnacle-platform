"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { OrgLogo } from "@/components/organization/org-logo";
import { confirmLogo, removeLogo, startLogoUpload } from "@/lib/actions/organization-logo";
import { orgLogoMessages } from "@/lib/i18n/messages/company/org-logo";
import { useLang } from "@/lib/i18n/use-lang";
import { LOGO_BUCKET, LOGO_TYPES, logoFileSchema } from "@/lib/organizations/logo";
import { createLazyClient } from "@/lib/supabase/lazy-browser";

// The company logo on the company profile (owners and admins): choosing a file uploads it at once, straight to Storage
// through a signed URL, and then makes it the logo; the logo shows on the company's public pages and directory cards.
export function LogoSection({ slug, name, path }: { slug: string; name: string; path: string | null }) {
  const lang = useLang();
  const t = orgLogoMessages(lang);
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [busy, startBusy] = useTransition();
  const [status, setStatus] = useState("");

  function upload(file: File) {
    const checked = logoFileSchema(lang).safeParse({ type: file.type, size: file.size });
    if (!checked.success) {
      toastError(t.notSaved, checked.error.issues[0]?.message ?? t.fileRule);
      return;
    }
    startBusy(async () => {
      setStatus(t.uploading);
      const started = await startLogoUpload(slug, checked.data);
      if (!started.upload) {
        setStatus("");
        toastError(t.notSaved, started.message ?? t.fileRule);
        return;
      }
      const supabase = await createLazyClient();
      const { error } = await supabase.storage
        .from(LOGO_BUCKET)
        .uploadToSignedUrl(started.upload.path, started.upload.token, file, { contentType: file.type });
      const confirmed = error ? { message: t.notSent } : await confirmLogo(slug);
      setStatus("");
      if (confirmed.message) {
        toastError(t.notSaved, confirmed.message);
        return;
      }
      toast({ title: t.saved });
      router.refresh();
    });
  }

  function remove() {
    startBusy(async () => {
      const removed = await removeLogo(slug);
      if (removed.message) {
        toastError(t.notRemoved, removed.message);
        return;
      }
      toast({ title: t.removed });
      router.refresh();
    });
  }

  return (
    <section aria-labelledby="logo-heading" className="grid gap-3">
      <h2 id="logo-heading" className="text-h2">
        {t.heading}
      </h2>
      <div className="flex flex-wrap items-center gap-4">
        <OrgLogo name={name} path={path} size="lg" />
        <div className="grid gap-2">
          <p className="text-small text-muted-foreground">
            {t.shownOn} {t.fileRule}
          </p>
          <div className="flex flex-wrap gap-2">
            <input
              ref={input}
              type="file"
              accept={LOGO_TYPES.join(",")}
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];
                event.currentTarget.value = "";
                if (file) upload(file);
              }}
            />
            <FormButton type="button" variant="secondary" busy={busy} onClick={() => input.current?.click()} className="w-auto">
              {path ? t.replace : t.upload}
            </FormButton>
            {path ? (
              <FormButton type="button" variant="secondary" disabled={busy} onClick={remove} className="w-auto">
                {t.remove}
              </FormButton>
            ) : null}
          </div>
          <p role="status" aria-live="polite" className="text-small text-muted-foreground">
            {status}
          </p>
        </div>
      </div>
    </section>
  );
}
