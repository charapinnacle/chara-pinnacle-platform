import { COMPLAINTS_SLUG, LegalLink } from "@/components/forms/text-link";
import type { AccessLogItem } from "@/lib/access-log/fetch-access-log";
import { formatDateTime } from "@/lib/i18n/format";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { accessLogMessages } from "@/lib/i18n/messages/worker/access-log";
import { useLang } from "@/lib/i18n/use-lang";

export function AccessLogTable({ items }: { items: AccessLogItem[] }) {
  const lang = useLang();
  const t = accessLogMessages(lang);
  const purposes: Readonly<Record<string, string>> = t.purposes;
  const { organisation: organisationHeading, document: documentHeading, dateTime, purpose } = t.columns;
  return (
    <div className="relative overflow-x-auto rounded-lg border">
      <table className="w-full text-start text-body">
        <caption className="sr-only">{t.caption}</caption>
        <thead className="bg-muted/50 text-start text-small">
          <tr>
            {[organisationHeading, documentHeading, dateTime, purpose].map((heading) => (
              <th key={heading} scope="col" className="px-3 py-2 text-start font-semibold">
                {heading}
              </th>
            ))}
            <th scope="col" className="px-3 py-2 text-start font-semibold">
              <span className="sr-only">{t.report}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const organisation = item.organizationName ?? t.formerOrganisation;
            const document = item.purpose === "full_profile_view" ? t.fullProfile : (item.documentTitle ?? t.deletedDocument);
            return (
              <tr key={item.id} className="border-t align-top">
                <th scope="row" className="min-w-32 px-3 py-3 text-start font-medium break-words">
                  {organisation}
                </th>
                <td className="min-w-32 px-3 py-3 break-words">{document}</td>
                <td className="px-3 py-3">
                  <time dateTime={item.accessedAt}>{formatDateTime(item.accessedAt, lang)}</time>
                </td>
                <td className="px-3 py-3">{purposes[item.purpose] ?? t.purposes.application_review}</td>
                <td className="px-3 py-3">
                  <LegalLink lang={lang} slug={COMPLAINTS_SLUG} newTabLabel={formsMessages(lang).opensInNewTab}>
                    {t.reportSuspicious}
                    <span className="sr-only"> {t.reportTarget(document, organisation)}</span>
                  </LegalLink>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
