import { PortalButton } from "@/components/billing/portal-button";
import { Notice } from "@/components/forms/notice";
import { graceEnd } from "@/lib/dashboard/plan-status";
import { formatShortDate } from "@/lib/i18n/format";
import { type Locale } from "@/lib/i18n/locale";
import { billingPageMessages } from "@/lib/i18n/messages/company/billing-page";
import { rich } from "@/lib/i18n/rich";

type PastDueAlertProps = { slug: string; pastDueSince: Date; now: Date; lang: Locale };

// A sentence whose <time> part is the given date.
function withDate(text: (date: string) => string, date: Date, lang: Locale) {
  const iso = date.toISOString();
  return rich(text(formatShortDate(iso, lang)), { time: (chunk) => <time dateTime={iso}>{chunk}</time> });
}

// The warning for an owner or an admin while a payment has failed (FR-G4): the plan stays until Stripe's retries end on
// the last day of the grace period, and the button opens the portal where the card is changed. A member sees none.
export function PastDueAlert({ slug, pastDueSince, now, lang }: PastDueAlertProps) {
  const t = billingPageMessages(lang).pastDue;
  const end = graceEnd(pastDueSince);
  return (
    <Notice tone="error" role="alert">
      <div className="grid gap-3">
        <p>
          {withDate(t.paymentFailedOn, pastDueSince, lang)} {end <= now ? t.graceEnded : withDate(t.updateBefore, end, lang)}
        </p>
        <PortalButton slug={slug} label={t.updatePaymentMethod} />
      </div>
    </Notice>
  );
}
