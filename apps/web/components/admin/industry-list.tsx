import { Factory } from "lucide-react";
import { IndustryDialog } from "@/components/admin/industry-dialog";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { Section } from "@/components/layout/section";
import { formatCount } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { listIndustriesForAdmin, listIndustryOther } from "@/lib/dal/admin-industries";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";

// The industries with their search words, and what companies named under Other, which tells what to add.
export async function IndustryList({ lang }: { lang: string }) {
  const [industries, other] = await Promise.all([listIndustriesForAdmin(), listIndustryOther()]);
  const t = referenceDataMessages(lang);

  return (
    <>
      <Section id="industries" title={t.industries.title} description={t.industries.listDescription}>
        <div>
          <IndustryDialog />
        </div>
        <ResultsTable caption={t.industries.title} columns={[t.industries.industry, t.searchWords, t.actions]}>
          {industries.map((industry) => (
            <tr key={industry.code}>
              <td className={`${cell} min-w-40 break-words font-medium`}>{industry.name}</td>
              <td className={`${cell} min-w-48 break-words text-muted-foreground`}>{industry.synonyms.join(", ") || t.none}</td>
              <td className={cell}>
                <IndustryDialog industry={industry} />
              </td>
            </tr>
          ))}
        </ResultsTable>
      </Section>
      <Section id="other" title={t.industries.otherTitle} description={t.industries.otherDescription}>
        {other.length === 0 ? (
          <EmptyState icon={Factory} flat title={t.industries.noOther} />
        ) : (
          <ResultsTable caption={t.industries.otherTitle} columns={[t.name, t.industries.companies]}>
            {other.map((row) => (
              <tr key={row.name}>
                <td className={`${cell} break-words`}>{row.name}</td>
                <td className={`${cell} tabular-nums`}>{formatCount(row.companies, asLocale(lang))}</td>
              </tr>
            ))}
          </ResultsTable>
        )}
      </Section>
    </>
  );
}
