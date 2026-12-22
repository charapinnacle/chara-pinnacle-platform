"use client";

import { Check } from "lucide-react";
import { partnerReviewMessages } from "@/lib/i18n/messages/admin/partner-review";
import { stepControlMessages } from "@/lib/i18n/messages/onboarding/step-controls";
import { useLang } from "@/lib/i18n/use-lang";

// What staff check in the review of a partner (FR-J1 AC11), on the Ready step and, compact, on the pending dashboard.
export function ReviewChecks({ id, compact }: { id: string; compact?: boolean }) {
  const lang = useLang();
  const heading = stepControlMessages(lang).reviewChecksHeading;
  const checks = partnerReviewMessages(lang).reviewChecks;
  if (compact) {
    return (
      <section aria-labelledby={id} className="grid gap-2">
        <h3 id={id} className="text-small font-medium text-muted-foreground">
          {heading}
        </h3>
        <ul className="flex flex-wrap gap-2">
          {checks.map((check) => (
            <li key={check} className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-small">
              <Check aria-hidden className="size-3.5 text-brand-ink" />
              {check}
            </li>
          ))}
        </ul>
      </section>
    );
  }
  return (
    <section aria-labelledby={id} className="grid gap-2">
      <h2 id={id} className="text-h3">
        {heading}
      </h2>
      <ul className="grid list-disc gap-1 ps-5 text-body">
        {checks.map((check) => (
          <li key={check}>{check}</li>
        ))}
      </ul>
    </section>
  );
}
