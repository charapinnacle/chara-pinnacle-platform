"use client";

import { BellOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { EmptyState } from "@/components/feedback/empty-state";
import { toastError, toastNetworkError } from "@/components/feedback/toast-store";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { TextLink } from "@/components/forms/text-link";
import { markNotificationsRead } from "@/lib/actions/notifications";
import { formatDateTime, formatRelative } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { notificationsMessages } from "@/lib/i18n/messages/worker/notifications";
import { useLang } from "@/lib/i18n/use-lang";
import type { NotificationItem, PresentedNotification } from "@/lib/notifications/present";
import { announceUnreadChanged } from "@/lib/notifications/unread-channel";
import { cn } from "@/lib/utils";

// An item as the page presented it on the server, in the page's language: the sentences of every kind in six languages
// stay out of the browser.
export type ListedNotification = Pick<NotificationItem, "id" | "readAt" | "createdAt"> & PresentedNotification;

type RowProps = {
  item: ListedNotification;
  read: boolean;
  lang: Locale;
  now: Date;
  onRead: (ids: string[]) => void;
};

function NotificationRow({ item, read, lang, now, onRead }: RowProps) {
  const { title, kindLabel, href, secondary } = item;
  const t = notificationsMessages(lang);
  const { pending, run } = useActionCall(t.notMarked);

  // Opening the item marks it read; the page it opens does not wait for that.
  function open() {
    if (read) return;
    onRead([item.id]);
    markNotificationsRead([item.id])
      .then((result) => {
        if (result.message) toastError(t.notMarked, result.message);
        announceUnreadChanged();
      })
      .catch(() => toastNetworkError(t.notMarked));
  }

  function markRead() {
    run(async () => {
      onRead([item.id]);
      const result = await markNotificationsRead([item.id]);
      announceUnreadChanged();
      return result;
    }, t.markedRead);
  }

  return (
    <li className={cn("grid gap-1 rounded-xl border bg-card p-card-sm", !read && "border-foreground/30 bg-accent/40")}>
      <p className="flex flex-wrap items-center gap-x-2 text-small text-muted-foreground">
        <span>{kindLabel}</span>
        <span aria-hidden>·</span>
        <time dateTime={item.createdAt} title={formatDateTime(item.createdAt, lang)}>
          {formatRelative(item.createdAt, now, lang)}
        </time>
      </p>
      <p className={cn("text-body wrap-anywhere", read ? "font-normal" : "font-semibold")}>
        {read ? null : <span className="sr-only">{t.unread}</span>}
        {href ? (
          <Link
            href={href}
            onClick={open}
            className="rounded-sm underline decoration-transparent decoration-[1.5px] underline-offset-4 transition-colors duration-150 hover:decoration-foreground focus-visible:decoration-foreground"
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </p>
      {secondary ? (
        <p className="text-small text-muted-foreground">
          {secondary.lead}{" "}
          <TextLink href={secondary.href}>{secondary.label}</TextLink>
          .
        </p>
      ) : null}
      {!href && !read ? (
        <div>
          <FormButton type="button" variant="secondary" className="w-auto" busy={pending} onClick={markRead}>
            {t.markRead}
            <span className="sr-only">: {title}</span>
          </FormButton>
        </div>
      ) : null}
    </li>
  );
}

type NotificationListProps = {
  items: ListedNotification[];
  // The time of the server render, so that the relative times of the server and the browser agree.
  renderedAt: string;
  nextHref: string | null;
  firstHref: string | null;
};

export function NotificationList({ items, renderedAt, nextHref, firstHref }: NotificationListProps) {
  const lang = useLang();
  const t = notificationsMessages(lang);
  const [readIds, setReadIds] = useState<ReadonlySet<string>>(() => new Set(items.filter((item) => item.readAt).map((item) => item.id)));
  const { pending, run } = useActionCall(t.notMarked);
  const now = new Date(renderedAt);
  const unread = items.filter((item) => !readIds.has(item.id)).length;

  function onRead(ids: string[]) {
    setReadIds((current) => new Set([...current, ...ids]));
  }

  function markAll() {
    run(async () => {
      const result = await markNotificationsRead(null);
      if (!result.message) onRead(items.map((item) => item.id));
      announceUnreadChanged();
      return result;
    }, t.allMarkedRead);
  }

  if (items.length === 0) {
    return firstHref ? (
      <EmptyState icon={BellOff} title={t.noMoreOnPage}>
        <TextLink standalone href={firstHref}>
          {t.backToFirst}
        </TextLink>
      </EmptyState>
    ) : (
      <EmptyState icon={BellOff} title={t.empty} description={t.emptyDescription} />
    );
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-small text-muted-foreground" aria-live="polite">
          {unread > 0 ? t.unreadOnPage(unread) : t.allRead}
        </p>
        {unread > 0 ? (
          <FormButton type="button" variant="secondary" className="w-auto" busy={pending} onClick={markAll}>
            {t.markAllRead}
          </FormButton>
        ) : null}
      </div>
      <ul className="grid gap-3" aria-label={t.title}>
        {items.map((item) => (
          <NotificationRow key={item.id} item={item} read={readIds.has(item.id)} lang={lang} now={now} onRead={onRead} />
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6">
        {nextHref ? (
          <TextLink standalone href={nextHref}>
            {t.older}
          </TextLink>
        ) : null}
        {firstHref ? (
          <TextLink standalone href={firstHref}>
            {t.backToFirst}
          </TextLink>
        ) : null}
      </div>
    </div>
  );
}
