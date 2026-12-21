import { cell, ResultsTable } from "@/components/admin/results-table";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { getPartnerModeration, type PartnerModeration } from "@/lib/dal/admin-reports";
import { formatCount, formatDate, formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { partnerModerationMessages } from "@/lib/i18n/messages/admin/partner-moderation";
import { adminPath } from "@/lib/routes";
import { reportReference } from "@/lib/validation/report";

// Staff read every availability listing of a partner to decide on it, the stale ones and those of a suspended or hidden
// partner included (DATA_MODEL.md 11.13), and the decisions taken so far. Nothing here is public.
export function PartnerModerationDetails({ lang, partner, headingLevel }: { lang: string; partner: PartnerModeration; headingLevel: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const headingClass = headingLevel === 2 ? "text-h2" : "text-h3";
  const locale = asLocale(lang);
  const t = partnerModerationMessages(locale);

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <Heading className={headingClass}>{t.availabilityListings}</Heading>
        {partner.listings.length === 0 ? (
          <p className="text-body">{t.noListings}</p>
        ) : (
          <ResultsTable caption={t.listingsCaption} columns={Object.values(t.listingColumns)}>
            {partner.listings.map((listing) => (
              <tr key={listing.id}>
                <td className={`${cell} break-words`}>{listing.occupation}</td>
                <td className={cell}>{listing.sourceCountry}</td>
                <td className={cell}>
                  {t.workers(formatCount(listing.available, locale), formatCount(listing.monthlyCapacity, locale), formatDate(listing.availableFrom, locale))}
                </td>
                <td className={cell}>
                  {listing.stale ? (
                    <StatusBadge status="warning" className="me-2">
                      {t.stale}
                    </StatusBadge>
                  ) : null}
                  <time dateTime={listing.confirmedAt}>{formatDate(listing.confirmedAt, locale)}</time>
                </td>
              </tr>
            ))}
          </ResultsTable>
        )}
      </div>
      <div className="grid gap-3">
        <Heading className={headingClass}>{t.decisions}</Heading>
        {partner.history.length === 0 ? (
          <p className="text-body">{t.noDecisions}</p>
        ) : (
          <ResultsTable caption={t.decisionsCaption} columns={Object.values(t.decisionColumns)}>
            {partner.history.map((entry) => (
              <tr key={entry.id}>
                <td className={cell}>{formatDateTime(entry.at, locale)}</td>
                <td className={cell}>{t.history[entry.action as keyof typeof t.history] ?? entry.action}</td>
                <td className={`${cell} break-words whitespace-pre-line`}>{entry.reasons}</td>
                <td className={cell}>
                  {entry.reportId ? (
                    <TextLink href={adminPath(lang, `reports/${entry.reportId}`)} dir="ltr" className="font-mono">
                      {reportReference(entry.reportId)}
                    </TextLink>
                  ) : (
                    t.ownFinding
                  )}
                </td>
              </tr>
            ))}
          </ResultsTable>
        )}
      </div>
    </div>
  );
}

// The same read for the page of a report about a partner, in its own boundary so the report does not wait for it.
export async function ReportPartnerDetails({ lang, organizationId }: { lang: string; organizationId: string }) {
  const partner = await getPartnerModeration(organizationId);
  return partner ? <PartnerModerationDetails lang={lang} partner={partner} headingLevel={3} /> : null;
}
