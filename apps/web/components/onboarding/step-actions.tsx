"use client";

import { ArrowLeft } from "lucide-react";
import { LinkButton } from "@/components/layout/link-button";
import { stepControlMessages } from "@/lib/i18n/messages/onboarding/step-controls";
import { useLang } from "@/lib/i18n/use-lang";

// The foot of a partner onboarding step (FR-J1): Back to the step before, and the step's own submit button.
export function StepActions({ backHref, children }: { backHref?: string; children: React.ReactNode }) {
  const lang = useLang();
  if (!backHref) return children;
  return (
    <div className="step-actions flex items-center justify-between gap-3">
      <LinkButton href={backHref} variant="secondary" className="min-h-12">
        <ArrowLeft aria-hidden className="size-4 rtl:-scale-x-100" />
        {stepControlMessages(lang).back}
      </LinkButton>
      {children}
    </div>
  );
}
