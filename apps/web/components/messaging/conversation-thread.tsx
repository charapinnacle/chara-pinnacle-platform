"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { TypedMessageCard } from "@/components/connections/typed-message-card";
import { toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import { MessageComposer, type ComposerOrganization } from "@/components/messaging/message-composer";
import { fetchEarlierMessages, markConversationRead } from "@/lib/actions/messaging";
import { typedMessageCard, type ConversationConnection } from "@/lib/connections/typed-messages";
import { formatDateTime } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { messagingThreadMessages } from "@/lib/i18n/messages/network/messaging-thread";
import { useConversationMessages } from "@/lib/messaging/hooks";
import { senderLabel } from "@/lib/messaging/present";
import { MESSAGES_PAGE_SIZE, type MessageItem } from "@/lib/messaging/thread";
import { announceMessagesRead } from "@/lib/messaging/unread";
import { appealPath, reportPath } from "@/lib/routes";
import { cn } from "@/lib/utils";

const NO_CONNECTIONS: Record<string, ConversationConnection> = {};

type ConversationThreadProps = {
  lang: string;
  conversationId: string;
  // The other party as the header names it.
  counterpart: string;
  initialMessages: MessageItem[];
  // The length a message may have, or null while the conversation is closed for new messages.
  maxChars: number | null;
  organization: ComposerOrganization | null;
  // Shown above the composer, or above what replaces it: the "Workers never pay" notice (FR-P3 AC11).
  notice?: React.ReactNode;
  // The connections of the typed messages by message id (FR-P2, V71), and whether the reader is the worker.
  connections?: Record<string, ConversationConnection>;
  reader?: "worker" | "organization";
  children?: React.ReactNode;
};

// One conversation (FR-P1 AC8 to AC10; NFR-S10, NFR-U3): the messages, oldest first, in a log region that announces what
// arrives, followed live through V64 (a Realtime signal, or a poll while the channel is not connected), marked read for
// the reader whenever a newer message shows (SOP P2-26 step Read). A body is rendered as text, so markup and addresses
// stay literal: nothing becomes an element or a link, and nothing is previewed. Each message of someone else can be reported
// (FR-P3 AC6); a message of the reader's side hidden by moderation says so with its decision (FR-S1, V73). children replaces
// the composer while the conversation is closed.
export function ConversationThread({
  lang,
  conversationId,
  counterpart,
  initialMessages,
  maxChars,
  organization,
  notice,
  connections: pageConnections = NO_CONNECTIONS,
  reader = "organization",
  children,
}: ConversationThreadProps) {
  const locale = asLocale(lang);
  const t = messagingThreadMessages(locale).thread;
  const { messages, connections, refresh, add } = useConversationMessages(conversationId, initialMessages, pageConnections);
  const [hasEarlier, setHasEarlier] = useState(initialMessages.length >= MESSAGES_PAGE_SIZE);
  const [loadingEarlier, startLoadingEarlier] = useTransition();
  const newestId = messages[0]?.id;
  const router = useRouter();
  const pathname = usePathname();
  const askedFor = useRef(new Set<string>());

  // A typed message that arrived live has no card yet: the page is read again once for it, which brings its connection.
  useEffect(() => {
    const missing = messages.filter((message) => message.kind !== "text" && !connections[message.id] && !askedFor.current.has(message.id));
    if (missing.length === 0) return;
    for (const message of missing) askedFor.current.add(message.id);
    router.refresh();
  }, [messages, connections, router]);

  useEffect(() => {
    // A failed call (a dropped connection) is left for the next newer message or opening to mark it again.
    void markConversationRead(conversationId)
      .then((marked) => {
        if (marked) announceMessagesRead();
      })
      .catch(() => undefined);
  }, [conversationId, newestId]);

  function showEarlier() {
    const oldest = messages.at(-1);
    if (!oldest) return;
    startLoadingEarlier(async () => {
      const page = await fetchEarlierMessages(conversationId, { at: oldest.createdAt, id: oldest.id });
      if (!page) {
        toastNetworkError(t.earlierFailed);
        return;
      }
      add(page);
      setHasEarlier(page.length >= MESSAGES_PAGE_SIZE);
    });
  }

  return (
    <div className="grid gap-section">
      <section aria-labelledby="thread-heading" className="grid gap-4">
        <h2 id="thread-heading" className="sr-only">
          {t.heading}
        </h2>
        {hasEarlier ? (
          <div>
            <FormButton type="button" variant="secondary" className="w-full sm:w-auto" busy={loadingEarlier} onClick={showEarlier}>
              {t.showEarlier}
            </FormButton>
          </div>
        ) : null}
        <div role="log" aria-label={t.log(counterpart)} aria-live="polite" className="grid gap-3">
          {messages.length === 0 ? (
            <p className="text-body text-muted-foreground">{t.empty}</p>
          ) : (
            <ol className="grid gap-3">
              {messages.toReversed().map((message) => (
                <li
                  key={message.id}
                  className={cn(
                    "grid w-full max-w-[85%] gap-1 rounded-xl border p-card-sm sm:max-w-[75%]",
                    message.mine ? "justify-self-end border-foreground/20 bg-accent/40" : "justify-self-start bg-card",
                  )}
                >
                  <p className="flex flex-wrap gap-x-2 text-small text-muted-foreground">
                    <span className="font-medium text-foreground wrap-anywhere">{senderLabel(message, locale)}</span>
                    <time dateTime={message.createdAt}>{formatDateTime(message.createdAt, locale)}</time>
                  </p>
                  <MessageCard lang={lang} card={typedMessageCard(message.kind, connections[message.id], reader, asLocale(lang))} />
                  <p className="text-body whitespace-pre-wrap wrap-anywhere">{message.body}</p>
                  {message.hiddenBy !== null ? (
                    <p className="text-small">
                      <strong>{t.hiddenTitle}</strong> {t.hiddenBody}{" "}
                      <TextLink href={appealPath(lang, message.hiddenBy)}>{t.seeReasons}</TextLink>
                    </p>
                  ) : message.mine ? null : (
                    <p className="text-small">
                      <TextLink href={reportPath(lang, "message", message.id, undefined, pathname)}>
                        <span aria-hidden>{t.report}</span>
                        <span className="sr-only">{t.reportMessage(senderLabel(message, locale), formatDateTime(message.createdAt, locale))}</span>
                      </TextLink>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
      {notice}
      {maxChars === null ? (
        children
      ) : (
        <MessageComposer
          conversationId={conversationId}
          recipient={counterpart}
          maxChars={maxChars}
          organization={organization}
          onSent={refresh}
        />
      )}
    </div>
  );
}

function MessageCard({ lang, card }: { lang: string; card: ReturnType<typeof typedMessageCard> }) {
  return card.kind === "text" ? null : <TypedMessageCard lang={lang} card={card} />;
}
