import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { EmailKindsForm } from "@/components/settings/email-kinds-form";
import { NotificationForm } from "@/components/settings/notification-form";
import { getEmailDelivery, getNotificationKinds } from "@/lib/dal/notifications";
import { getMyOrganizations } from "@/lib/dal/organizations";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { notificationSettingsMessages } from "@/lib/i18n/messages/worker/notification-settings";
import { homePath, settingsPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/settings/notifications">): Promise<Metadata> {
  return { title: notificationSettingsMessages((await params).lang).title, robots: { index: false } };
}

export default async function NotificationSettingsPage({ params }: PageProps<"/[lang]/settings/notifications">) {
  const { lang } = await params;
  const user = await requireUser(lang);
  if (user.accountKind !== "worker" && user.accountKind !== "company") redirect(homePath(lang, user.accountKind));
  const t = notificationSettingsMessages(lang);
  const nav = navigationMessages(lang).app;
  // The way to hear about new applications is for employers: a recruitment or staffing company has no vacancies.
  const employer = user.accountKind === "company" && (await getMyOrganizations(user.id)).some(({ type }) => type === "employer");
  const [delivery, kinds] = await Promise.all([
    employer ? getEmailDelivery() : null,
    isReleased("release_partner_directories").then((released) => (released ? getNotificationKinds(asLocale(lang)) : null)),
  ]);
  const optional = kinds?.filter((kind) => !kind.mandatory) ?? [];
  const mandatory = kinds?.filter((kind) => kind.mandatory) ?? [];

  return (
    <div className="grid w-full max-w-3xl gap-page">
      <PageHeader
        title={t.title}
        description={t.description}
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: nav.dashboard, href: homePath(lang, user.accountKind) },
              { label: nav.settings, href: settingsPath(lang) },
              { label: t.title },
            ]}
          />
        }
      />
      {delivery ? (
        <Section id="new-applications" title={t.newApplications.title} description={t.newApplications.description}>
          {kinds ? <p className="text-small text-muted-foreground">{t.newApplications.onlyWhileOn}</p> : null}
          <NotificationForm delivery={delivery} />
        </Section>
      ) : user.accountKind === "worker" ? (
        <Section id="application-updates" title={t.applicationUpdates.title} description={t.applicationUpdates.description}>
          <p className="text-body">{t.applicationUpdates.alwaysSent}</p>
        </Section>
      ) : null}
      {kinds ? (
        <Section id="email-notifications" title={t.emailNotifications.title} description={t.emailNotifications.description}>
          <div className="grid gap-6">
            {optional.length > 0 ? <EmailKindsForm kinds={optional} /> : null}
            <div className="grid gap-2">
              <h3 className="font-semibold">{t.alwaysSent}</h3>
              <p className="text-small text-muted-foreground">{t.alwaysSentDescription}</p>
              <ul className="grid gap-1">
                {mandatory.map(({ kind, label }) => (
                  <li key={kind} className="flex flex-wrap items-center justify-between gap-x-4 border-b py-2 last:border-b-0">
                    <span>{label}</span>
                    <span className="text-small text-muted-foreground">{t.alwaysSent}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      ) : null}
    </div>
  );
}
