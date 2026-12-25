"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ResultsPanel } from "@/components/admin/results-panel";
import { cell, ResultsTable } from "@/components/admin/results-table";
import { usePagedSearch } from "@/components/admin/use-paged-search";
import { FormButton } from "@/components/forms/form-button";
import { InputField } from "@/components/forms/form-field";
import { TextLink } from "@/components/forms/text-link";
import { searchAuditAction } from "@/lib/actions/admin-search";
import type { AuditRow } from "@/lib/dal/admin";
import { formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { auditMessages } from "@/lib/i18n/messages/admin/audit";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { adminPath } from "@/lib/routes";
import { auditFilterSchema, type AuditFilter, type AuditFilterForm, type TimeCursor } from "@/lib/validation/admin";

const emptyFilter: AuditFilterForm = { actor: "", action: "", entityType: "", entityId: "", from: "", to: "" };

export function AuditSearch({ lang }: { lang: string }) {
  const t = auditMessages(lang);
  const locale = asLocale(lang);
  const { control, handleSubmit } = useForm<AuditFilterForm, unknown, AuditFilter>({
    resolver: zodResolver(auditFilterSchema(lang)),
    defaultValues: emptyFilter,
  });
  const { state, page, search, next, previous, retry } = usePagedSearch<AuditFilter, AuditRow, NonNullable<TimeCursor>>(searchAuditAction);

  return (
    <div className="grid gap-page">
      <form noValidate className="grid max-w-3xl gap-4 sm:grid-cols-2" onSubmit={handleSubmit(search)}>
        <InputField control={control} name="actor" label={t.fields.actor} autoComplete="off" />
        <InputField control={control} name="action" label={t.fields.action} description={t.fields.actionHint} autoComplete="off" maxLength={100} />
        <InputField control={control} name="entityType" label={t.fields.entityType} description={t.fields.entityTypeHint} autoComplete="off" maxLength={100} />
        <InputField control={control} name="entityId" label={t.fields.entityId} autoComplete="off" maxLength={200} />
        <InputField control={control} name="from" label={t.fields.from} type="date" />
        <InputField control={control} name="to" label={t.fields.to} type="date" />
        <div className="sm:col-span-2">
          <FormButton type="submit" busy={state.status === "loading"} className="w-full sm:w-auto">
            {adminMessages(lang).search}
          </FormButton>
        </div>
      </form>
      <ResultsPanel
        lang={lang}
        status={state.status}
        empty={t.empty}
        failure={t.loadFailed}
        hasRows={state.rows.length > 0}
        page={page}
        hasNext={state.next !== null}
        onNext={next}
        onPrevious={previous}
        onRetry={retry}
      >
        <ResultsTable caption={t.caption} columns={t.columns}>
          {state.rows.map((row) => (
            <tr key={row.id}>
              <td className={cell}>{formatDateTime(row.createdAt, locale)}</td>
              <td className={`${cell} wrap-break-word`}>
                {row.actorId ? (
                  <TextLink href={adminPath(lang, `users/${row.actorId}`)}>
                    <span dir="ltr">{row.actorId}</span>
                  </TextLink>
                ) : (
                  t.system
                )}
              </td>
              <td className={`${cell} break-words`}>
                <span dir="ltr">{row.action}</span>
              </td>
              <td className={`${cell} wrap-break-word`}>
                <span dir="ltr">
                  {row.entityType}
                  {row.entityId ? `: ${row.entityId}` : ""}
                </span>
              </td>
              <td className={`${cell} break-words`}>{row.reason ?? ""}</td>
              <td className={`${cell} wrap-break-word`}>
                <span dir="ltr">{row.requestId}</span>
                {row.jobId ? ` (${t.backgroundJob(row.jobId)})` : ""}
              </td>
            </tr>
          ))}
        </ResultsTable>
      </ResultsPanel>
    </div>
  );
}
