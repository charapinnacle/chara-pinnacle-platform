"use client";

import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import type { AgencyWorkRule } from "@/lib/compliance/agency-work";
import { formatDate } from "@/lib/i18n/format";
import { agencyWorkMessages } from "@/lib/i18n/messages/network/agency-work";
import { useLang } from "@/lib/i18n/use-lang";

// What a destination country's law says about leased agency work, where an employer asks a staffing company for workers.
// General information with its source, never advice; nothing is shown for a country without rules. A Client Component, so
// the server pages and the request dialogs that show it read the page's language the same way.
export function AgencyWorkNotice({ rules }: { rules: readonly AgencyWorkRule[] }) {
  const lang = useLang();
  if (rules.length === 0) return null;
  const t = agencyWorkMessages(lang);
  return (
    <Notice tone="warning" role="note" className="grid gap-3">
      <p className="font-semibold">{t.heading}</p>
      <ul className="grid gap-3">
        {rules.map((rule) => (
          <li key={rule.id} className="grid gap-1">
            <p className="font-medium">{rule.title}</p>
            <p>{rule.notice}</p>
            <p className="text-small">
              <TextLink href={rule.sourceUrl} target="_blank" rel="noopener noreferrer" prefetch={false}>
                {t.source}
                <span className="sr-only">{t.sourceFor(rule.title)}</span>
              </TextLink>
              {t.checked(formatDate(rule.reviewedOn, lang))}
            </p>
          </li>
        ))}
      </ul>
      <p className="text-small">{t.disclaimer}</p>
    </Notice>
  );
}
