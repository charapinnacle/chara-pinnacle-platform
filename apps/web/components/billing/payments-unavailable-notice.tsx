import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { asLocale } from "@/lib/i18n/locale";
import { billingActionsMessages } from "@/lib/i18n/messages/company/billing-actions";
import { billingPageMessages } from "@/lib/i18n/messages/company/billing-page";
import { rich } from "@/lib/i18n/rich";

// Shown where a plan or a boost is bought while payments_available is off: the plans can be read, nothing can be paid.
export function PaymentsUnavailableNotice({ lang, what }: { lang: string; what: string }) {
  const locale = asLocale(lang);
  return (
    <Notice tone="info" role="status" className="grid gap-1">
      <p className="font-medium">{billingActionsMessages(locale).paymentsUnavailable}</p>
      <p>
        {what}{" "}
        {rich(billingPageMessages(locale).contactToStart, {
          link: (chunk) => <TextLink href={`/${lang}/contact`}>{chunk}</TextLink>,
        })}
      </p>
    </Notice>
  );
}
