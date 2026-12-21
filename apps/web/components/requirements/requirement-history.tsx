import { Notice } from "@/components/forms/notice";
import { formatDateTime } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { requirementDetailTexts } from "@/lib/i18n/messages/network/requirement-details";
import { rich } from "@/lib/i18n/rich";
import { changedByText, changeLines, type ChangeNames, type RequirementVersion } from "@/lib/requirements/versions";

type RequirementHistoryProps = {
  lang: Locale;
  // The id of the section, which the change notices link to on the invitation page; it takes the focus from there.
  id: string;
  title: string;
  intro: string;
  empty: string;
  // null when the history could not be read: the page stays up and says so.
  versions: RequirementVersion[] | null;
  names: ChangeNames;
};

// The saved edits of a published requirement, newest first (FR-M2 step Edit): when, for the employer who saved it, and
// each changed field with its old and new value. The employer's requirement page and the partner's invitation page show
// it; the partner's list holds only the edits since its invitation and never names the member.
export function RequirementHistory({ lang, id, title, intro, empty, versions, names }: RequirementHistoryProps) {
  const t = requirementDetailTexts(lang).history;
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} tabIndex={-1} className="grid scroll-mt-24 gap-3 outline-none">
      <h2 id={headingId} className="text-h2">
        {title}
      </h2>
      {versions === null ? (
        <Notice tone="warning" role="status">
          {t.loadFailed}
        </Notice>
      ) : (
        <>
          <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">{intro}</p>
          {versions.length === 0 ? (
            <p className="text-small text-muted-foreground">{empty}</p>
          ) : (
            <ol className="grid gap-4">
              {versions.map((version) => {
                const who = changedByText(version.changedBy, lang);
                const date = formatDateTime(version.createdAt, lang);
                return (
                  <li key={version.version} className="grid gap-3 rounded-xl border bg-card p-card">
                    <p className="text-small text-muted-foreground">
                      {rich(who ? t.changedOnBy(date, who) : t.changedOn(date), {
                        time: (chunk) => <time dateTime={version.createdAt}>{chunk}</time>,
                      })}
                    </p>
                    <dl className="grid gap-3">
                      {changeLines(version, names, lang).map((line) => (
                        <div key={line.field} className="grid gap-1">
                          <dt className="font-medium">{line.label}</dt>
                          <dd className="grid gap-0.5 text-body break-words">
                            <span>
                              <span className="text-muted-foreground">{t.before}</span>
                              <span className="whitespace-pre-line">{line.before}</span>
                            </span>
                            <span>
                              <span className="text-muted-foreground">{t.after}</span>
                              <span className="whitespace-pre-line">{line.after}</span>
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                );
              })}
            </ol>
          )}
        </>
      )}
    </section>
  );
}
