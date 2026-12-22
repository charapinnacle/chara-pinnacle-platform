import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsMessages } from "@/lib/i18n/messages/company/applicants";
import { rich } from "@/lib/i18n/rich";
import type { MemberRole } from "@/lib/validation/team";

export function ShortlistingUpgrade({ lang, role, billingHref }: { lang: Locale; role: MemberRole; billingHref: string }) {
  const t = applicantsMessages(lang).shortlisting;
  return (
    <Notice tone="info" role="status">
      {role === "member" ? t.member : rich(t.admin, { link: (chunk) => <TextLink href={billingHref}>{chunk}</TextLink> })}
    </Notice>
  );
}
