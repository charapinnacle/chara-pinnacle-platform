"use client";

import { Briefcase } from "lucide-react";
import { useDeferredValue } from "react";
import { useForm, useWatch } from "react-hook-form";
import { OccupationDialog } from "@/components/admin/occupation-dialog";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { EmptyState } from "@/components/feedback/empty-state";
import { InputField } from "@/components/forms/form-field";
import type { OccupationItem } from "@/lib/dal/reference";
import { referenceDataMessages } from "@/lib/i18n/messages/admin/reference-data";
import { useLang } from "@/lib/i18n/use-lang";

// The 436 occupations, narrowed as the administrator types a part of the name, a search word or the code.
export function OccupationList({ occupations }: { occupations: OccupationItem[] }) {
  const t = referenceDataMessages(useLang());
  const { control } = useForm<{ term: string }>({ defaultValues: { term: "" } });
  const term = useDeferredValue(useWatch({ control, name: "term" }).trim().toLowerCase());
  const shown = term
    ? occupations.filter(
        (occupation) =>
          occupation.code.startsWith(term) ||
          occupation.label.toLowerCase().includes(term) ||
          occupation.synonyms.some((word) => word.toLowerCase().includes(term)),
      )
    : occupations;

  return (
    <div className="grid gap-4">
      <form role="search" className="max-w-xl" onSubmit={(event) => event.preventDefault()}>
        <InputField
          control={control}
          name="term"
          label={t.occupations.find}
          description={t.occupations.findHint}
          maxLength={100}
          autoComplete="off"
        />
      </form>
      {shown.length === 0 ? (
        <EmptyState icon={Briefcase} flat title={t.occupations.noMatch} />
      ) : (
        <ResultsTable caption={t.occupations.title} columns={[t.occupations.occupation, t.occupations.code, t.searchWords, t.actions]}>
          {shown.map((occupation) => (
            <tr key={occupation.code}>
              <td className={`${cell} min-w-40 break-words font-medium`}>{occupation.label}</td>
              <td className={`${cell} tabular-nums text-muted-foreground`}>{occupation.code}</td>
              <td className={`${cell} min-w-48 break-words text-muted-foreground`}>{occupation.synonyms.join(", ") || t.none}</td>
              <td className={cell}>
                <OccupationDialog occupation={occupation} />
              </td>
            </tr>
          ))}
        </ResultsTable>
      )}
    </div>
  );
}
