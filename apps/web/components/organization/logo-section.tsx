"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { OrgLogo } from "@/components/organization/org-logo";
import { confirmLogo, removeLogo, startLogoUpload } from "@/lib/actions/organization-logo";
import { LOGO_BUCKET, LOGO_FILE_RULE, LOGO_TYPES, logoFileSchema } from "@/lib/organizations/logo";
import { createLazyClient } from "@/lib/supabase/lazy-browser";

const NOT_SAVED = "The logo was not saved";

// The company logo on the company profile (owners and admins): choosing a file uploads it at once, straight to Storage
// through a signed URL, and then makes it the logo; the logo shows on the company's public pages and directory cards.
export function LogoSection({ slug, name, path }: { slug: string; name: string; path: string | null }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [busy, startBusy] = useTransition();
  const [status, setStatus] = useState("");

  function upload(file: File) {
    const checked = logoFileSchema.safeParse({ type: file.type, size: file.size });
    if (!checked.success) {
      toastError(NOT_SAVED, checked.error.issues[0]?.message ?? LOGO_FILE_RULE);
      return;
    }
    startBusy(async () => {
      setStatus("Uploading the logo…");
      const started = await startLogoUpload(slug, checked.data);
      if (!started.upload) {
        setStatus("");
        toastError(NOT_SAVED, started.message ?? LOGO_FILE_RULE);
        return;
      }
      const supabase = await createLazyClient();
      const { error } = await supabase.storage
        .from(LOGO_BUCKET)
        .uploadToSignedUrl(started.upload.path, started.upload.token, file, { contentType: file.type });
      const confirmed = error ? { message: "The image could not be sent. Try again." } : await confirmLogo(slug);
      setStatus("");
      if (confirmed.message) {
        toastError(NOT_SAVED, confirmed.message);
        return;
      }
      toast({ title: "Logo saved" });
      router.refresh();
    });
  }

  function remove() {
    startBusy(async () => {
      const removed = await removeLogo(slug);
      if (removed.message) {
        toastError("The logo was not removed", removed.message);
        return;
      }
      toast({ title: "Logo removed" });
      router.refresh();
    });
  }

  return (
    <section aria-labelledby="logo-heading" className="grid gap-3">
      <h2 id="logo-heading" className="text-h2">
        Company logo
      </h2>
      <div className="flex flex-wrap items-center gap-4">
        <OrgLogo name={name} path={path} size="lg" />
        <div className="grid gap-2">
          <p className="text-small text-muted-foreground">
            Shown on your company page and in the directories. {LOGO_FILE_RULE}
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
              {path ? "Replace logo" : "Upload logo"}
            </FormButton>
            {path ? (
              <FormButton type="button" variant="secondary" disabled={busy} onClick={remove} className="w-auto">
                Remove logo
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
