import { Factory } from "lucide-react";
import { IndustryDialog } from "@/components/admin/industry-dialog";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { Section } from "@/components/layout/section";
import { listIndustriesForAdmin, listIndustryOther } from "@/lib/dal/admin-industries";

// The industries with their search words, and what companies named under Other, which tells what to add.
export async function IndustryList() {
  const [industries, other] = await Promise.all([listIndustriesForAdmin(), listIndustryOther()]);

  return (
    <>
      <Section id="industries" title="Industries" description="Each industry is found by its name and by its search words.">
        <div>
          <IndustryDialog />
        </div>
        <ResultsTable caption="Industries" columns={["Industry", "Search words", "Actions"]}>
          {industries.map((industry) => (
            <tr key={industry.code}>
              <td className={`${cell} min-w-40 break-words font-medium`}>{industry.name}</td>
              <td className={`${cell} min-w-48 break-words text-muted-foreground`}>{industry.synonyms.join(", ") || "None"}</td>
              <td className={cell}>
                <IndustryDialog industry={industry} />
              </td>
            </tr>
          ))}
        </ResultsTable>
      </Section>
      <Section
        id="other"
        title="Named under Other"
        description="What companies typed when they chose Other. For a name that comes up often, add a search word to an industry or add an industry."
      >
        {other.length === 0 ? (
          <EmptyState icon={Factory} flat title="No company has chosen Other yet" />
        ) : (
          <ResultsTable caption="Named under Other" columns={["Name", "Companies"]}>
            {other.map((row) => (
              <tr key={row.name}>
                <td className={`${cell} break-words`}>{row.name}</td>
                <td className={`${cell} tabular-nums`}>{row.companies}</td>
              </tr>
            ))}
          </ResultsTable>
        )}
      </Section>
    </>
  );
}
