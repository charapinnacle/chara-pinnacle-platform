import { cell, ResultsTable } from "@/components/admin/results-table";
import { countText, dayLabel, percentText } from "@/lib/admin/network-statistics";
import { partnerSearchCounts, type PartnerSearchKind } from "@/lib/dal/admin";
import { getCountries } from "@/lib/dal/reference";
import type { Locale } from "@/lib/i18n/locale";
import { statisticsMessages } from "@/lib/i18n/messages/admin/statistics";

// A share only of counts that are shown: a hidden part has a hidden share.
function share(part: number | null, whole: number | null, lang: Locale): string {
  return part === null || whole === null || whole === 0 ? "-" : percentText(Math.round((part / whole) * 100), lang);
}

// The KPIs of Find Recruitment Partners (FR-L1), Find Staffing Partners (FR-L2), the available workforce search (FR-K3)
// and Find Employers (FR-L3): searches with at least one result and zero-result searches by destination, from the search
// log, which holds nothing personal. Counts below the privacy threshold read "fewer than" it, as in the partner network
// figures. A destination is named in the page's language.
export async function PartnerSearchCounts({ lang, kind, from, to }: { lang: Locale; kind: PartnerSearchKind; from: string; to: string }) {
  const [counts, countries] = await Promise.all([partnerSearchCounts(kind, from, to), getCountries(lang)]);
  const names = new Map(countries.map((country) => [country.code, country.name]));
  const t = statisticsMessages(lang).searches;
  const label = t.kinds[kind];
  const [start, end] = [dayLabel(from, lang), dayLabel(to, lang)];
  const count = (value: number | null) => countText(value, counts.minCount, lang);
  return (
    <div className="grid gap-4">
      <ResultsTable caption={t.caption(label, start, end)} columns={[t.searches, t.count, t.share]}>
        <tr>
          <td className={cell}>{t.withResults}</td>
          <td className={cell}>{count(counts.withResults)}</td>
          <td className={cell}>{share(counts.withResults, counts.searches, lang)}</td>
        </tr>
        <tr>
          <td className={cell}>{t.withoutResults}</td>
          <td className={cell}>{count(counts.zeroResults)}</td>
          <td className={cell}>{share(counts.zeroResults, counts.searches, lang)}</td>
        </tr>
        <tr className="font-medium">
          <td className={cell}>{t.all}</td>
          <td className={cell}>{count(counts.searches)}</td>
          <td className={cell}>{counts.searches === null || counts.searches === 0 ? "-" : percentText(100, lang)}</td>
        </tr>
      </ResultsTable>
      <ResultsTable caption={t.zeroCaption(label, start, end)} columns={[t.destination, t.searchesWithoutResults]}>
        {counts.zeroByDestination.length === 0 ? (
          <tr>
            <td className={cell} colSpan={2}>
              {t.noDestination(counts.minCount)}
            </td>
          </tr>
        ) : (
          counts.zeroByDestination.map((row) => (
            <tr key={row.code}>
              <td className={cell}>{names.get(row.code) ?? row.name}</td>
              <td className={cell}>{count(row.searches)}</td>
            </tr>
          ))
        )}
      </ResultsTable>
    </div>
  );
}
