import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { PageHeader } from "@/components/layout/page-header";
import { NotificationList } from "@/components/notifications/notification-list";
import { getEmailUndeliverable, listMyNotifications } from "@/lib/dal/notifications";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { notificationsMessages } from "@/lib/i18n/messages/worker/notifications";
import { presentNotification } from "@/lib/notifications/present";
import { homePath, notificationSettingsPath, notificationsPath } from "@/lib/routes";
import { parseListCursor } from "@/lib/validation/job";

export async function generateMetadata({ params }: PageProps<"/[lang]/notifications">): Promise<Metadata> {
  const { lang } = await params;
  return { title: notificationsMessages(lang).title, robots: { index: false } };
}

// For workers and company users while release 2a is switched on; before that the address does not exist.
export default async function NotificationsPage({ params, searchParams }: PageProps<"/[lang]/notifications">) {
  const { lang } = await params;
  const user = await requireUser(lang);
  if (user.accountKind === null) redirect(homePath(lang, null));
  if (!(await isReleased("release_partner_directories"))) notFound();
  const t = notificationsMessages(lang);

  const cursor = parseListCursor((await searchParams).cursor);
  const [{ items, nextCursor }, undeliverable] = await Promise.all([listMyNotifications(cursor), getEmailUndeliverable()]);
  const listed = items.map(({ id, kind, payload, readAt, createdAt }) => ({
    id,
    readAt,
    createdAt,
    ...presentNotification({ kind, payload }, { lang, accountKind: user.accountKind }),
  }));

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        description={t.description}
        actions={
          <TextLink standalone href={notificationSettingsPath(lang)}>
            {t.settingsLink}
          </TextLink>
        }
      />
      {undeliverable ? (
        <Notice tone="warning" role="status">
          <p className="font-semibold">{t.undeliverableTitle}</p>
          <p>{t.undeliverableBody}</p>
        </Notice>
      ) : null}
      <NotificationList
        items={listed}
        renderedAt={new Date().toISOString()}
        nextHref={nextCursor ? notificationsPath(lang, nextCursor) : null}
        firstHref={cursor ? notificationsPath(lang) : null}
      />
    </div>
  );
}
