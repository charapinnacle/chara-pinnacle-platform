import { DetailList } from "@/components/layout/detail-list";
import type { Locale } from "@/lib/i18n/locale";
import { publicPartsMessages } from "@/lib/i18n/messages/public/public-parts";
import type { SettingRow } from "@/lib/public/setting-rows";

export function SettingDetails({ rows, lang }: { rows: readonly SettingRow[]; lang: Locale }) {
  if (rows.length === 0) return <p className="text-muted-foreground">{publicPartsMessages(lang).detailsBeingCompleted}</p>;
  return (
    <DetailList
      items={rows.map(({ label, value, mailto }) => ({
        label,
        value: mailto ? (
          <a href={mailto} dir="ltr" className="font-medium text-primary underline underline-offset-4">
            {value}
          </a>
        ) : (
          <span className="whitespace-pre-line">{value}</span>
        ),
      }))}
    />
  );
}
