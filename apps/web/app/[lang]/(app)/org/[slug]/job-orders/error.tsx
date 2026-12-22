"use client";

import { LoadError } from "@/components/feedback/load-error";
import { jobOrderErrorMessages } from "@/lib/i18n/messages/network/job-order-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function JobOrdersError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="grid w-full gap-section">
      <LoadError title={jobOrderErrorMessages(useLang()).jobOrders} retry={retry} />
    </div>
  );
}
