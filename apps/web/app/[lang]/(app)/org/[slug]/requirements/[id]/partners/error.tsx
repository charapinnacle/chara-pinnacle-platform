"use client";

import { LoadError } from "@/components/feedback/load-error";
import { requirementErrorTexts } from "@/lib/i18n/messages/network/requirement-errors";
import { useLang } from "@/lib/i18n/use-lang";

export default function RequirementPartnersError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const lang = useLang();
  return (
    <div className="grid w-full gap-section">
      <LoadError title={requirementErrorTexts(lang).partners} retry={retry} />
    </div>
  );
}
