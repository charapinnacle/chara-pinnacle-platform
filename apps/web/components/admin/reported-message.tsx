"use client";

import { useState, useTransition } from "react";
import { toastError, toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { openReportedMessage } from "@/lib/actions/admin-reports";
import type { ReportedMessage } from "@/lib/dal/admin-reports";
import { formatDateTime } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { reportDecisionMessages } from "@/lib/i18n/messages/admin/report-decision";
import { useLang } from "@/lib/i18n/use-lang";
import { isRedirectError } from "@/lib/redirect-error";
import { cn } from "@/lib/utils";

// A member without a display name is named by the organisation, as elsewhere, never by email.
export function reportedSenderLabel({ senderKind, senderName, senderOrganizationName, senderFormer }: ReportedMessage, lang: Locale): string {
  const t = reportDecisionMessages(lang);
  if (senderKind === "worker") return t.candidate;
  const organization = senderOrganizationName ?? t.organisation;
  if (senderFormer) return t.formerMember(organization);
  return senderName ? t.member(senderName, organization) : t.memberOf(organization);
}

// The reported message and the five messages before and after it (FR-P3 AC7, NFR-C5), or the reported contact request
// (V73), opened only when the handler asks: every opening is recorded, so nothing is read with the page. The candidate is
// named "Candidate", as everywhere staff read.
export function ReportedMessageContext({ reportId, kind }: { reportId: number; kind: "message" | "contact_request" }) {
  const lang = useLang();
  const t = reportDecisionMessages(lang);
  const text = t.reported[kind];
  const [messages, setMessages] = useState<ReportedMessage[] | null>(null);
  const [pending, startTransition] = useTransition();

  function open() {
    startTransition(async () => {
      try {
        const result = await openReportedMessage(reportId);
        if (result.messages) setMessages(result.messages);
        else toastError(t.openFailure, result.message);
      } catch (error) {
        if (!isRedirectError(error)) toastNetworkError(t.openFailure);
      }
    });
  }

  if (!messages) {
    return (
      <div className="grid gap-3">
        <p className="text-body text-muted-foreground">{text.intro}</p>
        <div>
          <FormButton type="button" variant="secondary" className="w-full sm:w-auto" busy={pending} onClick={open}>
            {text.button}
          </FormButton>
        </div>
      </div>
    );
  }

  return (
    <section aria-labelledby="reported-message-heading" className="grid gap-3">
      <h3 id="reported-message-heading" className="text-h3">
        {text.heading}
      </h3>
      <ol className="grid gap-3">
        {messages.map((message) => (
          <li
            key={message.id}
            className={cn("grid gap-1 rounded-xl border p-card-sm", message.reported ? "border-foreground/40 bg-accent/40" : "bg-card")}
          >
            <p className="flex flex-wrap gap-x-2 text-small text-muted-foreground">
              <span className="font-medium text-foreground wrap-anywhere">{reportedSenderLabel(message, lang)}</span>
              <time dateTime={message.createdAt}>{formatDateTime(message.createdAt, lang)}</time>
              {message.reported ? <strong className="text-foreground">{text.marker}</strong> : null}
            </p>
            <p className="text-body whitespace-pre-wrap wrap-anywhere">{message.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
