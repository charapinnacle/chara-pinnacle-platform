"use client";

import { useId, useState, useTransition } from "react";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast, toastError, toastNetworkError } from "@/components/feedback/toast-store";
import { setCompanyPageVisibility } from "@/lib/actions/company-page";
import { orgCompanyPageMessages } from "@/lib/i18n/messages/company/org-company-page";
import { companyVisibilityMessages } from "@/lib/i18n/messages/public/companies-visibility";
import { useLang } from "@/lib/i18n/use-lang";
import { isRedirectError } from "@/lib/redirect-error";
import { cn } from "@/lib/utils";

// pageHref: the address of the public page, linked next to the switch while it is on; left out on the page itself.
type CompanyPageSwitchProps = { slug: string; enabled: boolean; pageHref?: string };

// The visibility switch of the public company page (FR-K5 AC9). Turning it on asks first, because the page is then public;
// turning it off takes effect at once. The switch shows the new state while the call runs and returns to the previous
// one when it fails.
export function CompanyPageSwitch({ slug, enabled: initial, pageHref }: CompanyPageSwitchProps) {
  const lang = useLang();
  const t = orgCompanyPageMessages(lang);
  const description = companyVisibilityMessages(lang).description;
  const [enabled, setEnabled] = useState(initial);
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  const labelId = useId();
  const descriptionId = useId();

  function change(next: boolean) {
    const previous = enabled;
    setConfirming(false);
    setEnabled(next);
    startTransition(async () => {
      try {
        const result = await setCompanyPageVisibility(slug, next);
        if (result.message !== undefined) {
          setEnabled(previous);
          toastError(t.failed, result.message);
          return;
        }
        if (result.enabled) {
          toast({ title: t.live, link: { href: result.href, label: t.view } });
        } else {
          toast({ title: t.off, description: t.offDescription });
        }
      } catch (error) {
        if (isRedirectError(error)) return;
        setEnabled(previous);
        toastNetworkError(t.failed);
      }
    });
  }

  return (
    <div className="flex items-start justify-between gap-6">
      <div className="grid gap-1">
        <span id={labelId} className="font-medium">
          {t.publicPage}
        </span>
        <p id={descriptionId} className="text-small text-muted-foreground">
          {description}
        </p>
        {enabled && pageHref ? (
          <TextLink standalone href={pageHref}>
            {t.view}
          </TextLink>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        aria-disabled={pending}
        onClick={() => {
          if (pending) return;
          if (enabled) change(false);
          else setConfirming(true);
        }}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 border-transparent transition-colors aria-disabled:cursor-progress",
          enabled ? "bg-primary" : "bg-muted-foreground",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "inline-block size-6 rounded-full bg-card shadow-sm transition-transform",
            enabled ? "translate-x-5 rtl:-translate-x-5" : "translate-x-0",
          )}
        />
      </button>
      <ModalDialog open={confirming} onClose={() => setConfirming(false)} title={t.confirmTitle}>
        <p className="text-body leading-relaxed">{description}</p>
        <p className="text-body leading-relaxed">{t.turnOffAnyTime}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={() => setConfirming(false)}>
            {t.cancel}
          </FormButton>
          <FormButton type="button" onClick={() => change(true)}>
            {t.turnOn}
          </FormButton>
        </div>
      </ModalDialog>
    </div>
  );
}
