import { Notice } from "@/components/forms/notice";
import { formatDateTime } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { responseViewMessages } from "@/lib/i18n/messages/network/response-view";
import { rich } from "@/lib/i18n/rich";
import { versionChangeLines, type ResponseVersion } from "@/lib/responses/presentation";

// The versions of a response, newest first, each with the fields it changed from the one before (FR-O2 AC8, AC9); version
// 1 is the response as sent. null when the history could not be read: the page stays up and says so.
export function ResponseVersions({ lang, versions }: { lang: Locale; versions: ResponseVersion[] | null }) {
  const t = responseViewMessages(lang);
  return (
    <section id="history" aria-labelledby="response-history-heading" className="grid scroll-mt-24 gap-3">
      <h2 id="response-history-heading" className="text-h2">
        {t.history}
      </h2>
      {versions === null ? (
        <Notice tone="warning" role="status">
          {t.historyNotLoaded}
        </Notice>
      ) : (
        <ol className="grid gap-4" aria-label={t.versions}>
          {versions.map((version, index) => {
            const lines = versionChangeLines(version, versions[index + 1], lang);
            return (
              <li key={version.version} className="grid gap-2 rounded-xl border bg-card p-card">
                <p className="font-medium">
                  {rich(t.versionOn(version.version, formatDateTime(version.createdAt, lang)), {
                    time: (chunk) => <time dateTime={version.createdAt}>{chunk}</time>,
                  })}
                </p>
                {version.version === 1 ? (
                  <p className="text-small text-muted-foreground">{t.asSent}</p>
                ) : lines.length === 0 ? (
                  <p className="text-small text-muted-foreground">{t.noFieldChanged}</p>
                ) : (
                  <ul className="grid gap-2">
                    {lines.map((line) => (
                      <li key={line.label} className="grid gap-0.5">
                        <span className="text-small text-muted-foreground">{line.label}</span>
                        <span className="break-words whitespace-pre-line">
                          {line.before}{" "}
                          <span aria-hidden className="inline-block rtl:-scale-x-100">
                            →
                          </span>
                          <span className="sr-only"> {t.changedTo} </span> {line.after}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
