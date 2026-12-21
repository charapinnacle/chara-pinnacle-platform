"use client";

import { useState } from "react";
import { FormButton } from "@/components/forms/form-button";
import { DeleteDocumentDialog } from "@/components/documents/delete-document-dialog";
import { RenameForm } from "@/components/documents/rename-form";
import { useActionCall } from "@/components/feedback/use-action-call";
import { getDocumentDownload } from "@/lib/actions/documents";
import { documentStatus, expiryLabel, formatFileSize } from "@/lib/documents/presentation";
import type { DocumentItem } from "@/lib/documents/fetch-documents";
import { formatDate } from "@/lib/i18n/format";
import { documentLabelMessages } from "@/lib/i18n/messages/worker/documents-labels";
import { documentMessages } from "@/lib/i18n/messages/worker/documents";
import { useLang } from "@/lib/i18n/use-lang";

type DocumentRowProps = { item: DocumentItem; today: string; onChanged: () => void };

// Each cell prints its own column heading. An empty cell leaves the layout and loses its heading but stays in the
// accessibility tree, so every row keeps one cell per column header.
const labelled =
  "flex items-baseline gap-3 before:w-20 before:shrink-0 before:text-small before:font-semibold before:text-muted-foreground before:content-[attr(data-label)] empty:sr-only empty:before:content-none";

export function DocumentRow({ item, today, onChanged }: DocumentRowProps) {
  const lang = useLang();
  const t = documentMessages(lang);
  const columns = t.columns;
  const [renaming, setRenaming] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const download = useActionCall(t.couldNotDownload);
  const status = documentStatus(item.scanStatus, item.checking, lang);
  const expiry = expiryLabel(item.expiresOn, today, lang);

  return (
    <tr role="row" className="grid grid-cols-1 gap-1.5 border-t p-3 first:border-t-0">
      <th role="rowheader" scope="row" className="text-start font-medium break-words">
        {renaming ? (
          <RenameForm
            documentId={item.id}
            title={item.title}
            onDone={(renamed) => {
              setRenaming(false);
              if (renamed) onChanged();
            }}
          />
        ) : (
          item.title
        )}
      </th>
      <td role="cell" data-label={columns.type} className={labelled}>{documentLabelMessages(lang).types[item.type]}</td>
      <td role="cell" data-label={columns.size} className={labelled}>{formatFileSize(item.sizeBytes, lang)}</td>
      <td role="cell" data-label={columns.uploaded} className={labelled}>{formatDate(item.createdAt, lang)}</td>
      <td role="cell" data-label={columns.expires} className={labelled}>
        {expiry ?? (item.expiresOn ? formatDate(item.expiresOn, lang) : "")}
      </td>
      <td role="cell" data-label={columns.status} className={labelled}>{status.label}</td>
      <td role="cell" className="mt-2">
        <div className="flex flex-wrap gap-2">
          {status.usable && !renaming ? (
            <>
              <FormButton
                type="button"
                variant="secondary"
                busy={download.pending}
                onClick={() =>
                  download.run(async () => {
                    const result = await getDocumentDownload(item.id);
                    if (result.url) window.location.assign(result.url);
                    return result;
                  }, t.downloadStarting)
                }
              >
                {t.download}
                <span className="sr-only normal-case"> {item.title}</span>
              </FormButton>
              <FormButton type="button" variant="secondary" onClick={() => setRenaming(true)}>
                {t.rename}
                <span className="sr-only normal-case"> {item.title}</span>
              </FormButton>
            </>
          ) : null}
          <FormButton type="button" variant="secondary" onClick={() => setConfirming(true)}>
            {t.delete}
            <span className="sr-only normal-case"> {item.title}</span>
          </FormButton>
        </div>
        <DeleteDocumentDialog
          id={item.id}
          title={item.title}
          open={confirming}
          onClose={() => setConfirming(false)}
          onDeleted={onChanged}
        />
      </td>
    </tr>
  );
}
