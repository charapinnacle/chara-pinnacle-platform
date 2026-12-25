import { DocumentRow } from "@/components/documents/document-row";
import type { DocumentItem } from "@/lib/documents/fetch-documents";
import { documentMessages } from "@/lib/i18n/messages/worker/documents";
import { useLang } from "@/lib/i18n/use-lang";

type DocumentTableProps = { items: DocumentItem[]; today: string; onChanged: () => void };

export function DocumentTable({ items, today, onChanged }: DocumentTableProps) {
  const t = documentMessages(useLang());
  const { title, type, size, uploaded, expires, status } = t.columns;
  return (
    <div className="relative overflow-x-auto rounded-lg border">
      <table role="table" className="block w-full text-start text-body">
        <caption className="sr-only">{t.caption}</caption>
        <thead role="rowgroup" className="sr-only">
          <tr role="row">
            {[title, type, size, uploaded, expires, status].map((heading) => (
              <th key={heading} role="columnheader" scope="col">
                {heading}
              </th>
            ))}
            <th role="columnheader" scope="col">
              <span className="sr-only">{t.actions}</span>
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="block">
          {items.map((item) => (
            <DocumentRow key={item.id} item={item} today={today} onChanged={onChanged} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
