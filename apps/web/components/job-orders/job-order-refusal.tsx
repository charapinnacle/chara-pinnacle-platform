import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import type { JobOrderRefusal } from "@/lib/dal/job-orders";
import type { Locale } from "@/lib/i18n/locale";
import { jobOrderMessages } from "@/lib/i18n/messages/network/job-orders";
import { companyDashboardPath, workforceProfilePath } from "@/lib/routes";

// Why the marketplace shows a company nothing (FR-N1 AC3: not listed and suspended partners are refused).
export function JobOrderRefusalNotice({ lang, slug, reason }: { lang: Locale; slug: string; reason: JobOrderRefusal }) {
  const t = jobOrderMessages(lang);
  return (
    <Notice tone="info" role="status">
      <p>{t.refusals[reason]}</p>
      {reason === "not_listed" ? (
        <p className="mt-2">
          <TextLink href={companyDashboardPath(lang, "recruitment", slug)}>{t.seeReview}</TextLink>
        </p>
      ) : reason === "profile_hidden" ? (
        <p className="mt-2">
          <TextLink href={`${workforceProfilePath(lang, slug)}#moderation-heading`}>{t.seeDecision}</TextLink>
        </p>
      ) : null}
    </Notice>
  );
}
