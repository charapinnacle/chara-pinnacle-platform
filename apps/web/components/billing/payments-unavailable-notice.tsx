import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { PAYMENTS_UNAVAILABLE } from "@/lib/validation/billing";

// Shown where a plan or a boost is bought while payments_available is off: the plans can be read, nothing can be paid.
export function PaymentsUnavailableNotice({ lang, what }: { lang: string; what: string }) {
  return (
    <Notice tone="info" role="status" className="grid gap-1">
      <p className="font-medium">{PAYMENTS_UNAVAILABLE}</p>
      <p>
        {what} To start now, <TextLink href={`/${lang}/contact`}>contact us</TextLink>.
      </p>
    </Notice>
  );
}
