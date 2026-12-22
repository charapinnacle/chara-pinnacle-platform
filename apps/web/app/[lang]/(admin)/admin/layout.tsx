import { AdminNav } from "@/components/admin/admin-nav";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AccountMenu } from "@/components/layout/account-panel";
import { AppShell } from "@/components/layout/app-shell";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { entriesFor } from "@/lib/admin/navigation";
import { isReleased } from "@/lib/dal/release";
import { getAccountName } from "@/lib/dal/account";
import { getCurrentUser, getPlatformRoles } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { adminPath } from "@/lib/routes";

// The navigation is only a convenience: every page asks for its role itself, because a layout does not run again when a
// person moves between pages. A visitor and a user without a role get no entries; a Verification Reviewer gets the partner
// reviews once release 2a is on.
export default async function AdminLayout({ children, params }: LayoutProps<"/[lang]/admin">) {
  const { lang } = await params;
  const user = await getCurrentUser();
  const roles = user ? await getPlatformRoles() : [];
  const released = roles.length > 0 && (await isReleased("release_partner_directories")) ? (["release_partner_directories"] as const) : [];
  const locale = asLocale(lang);
  const entries = entriesFor(roles, released, locale).map(({ label, segment }) => ({
    label,
    segment,
    href: adminPath(lang, segment),
    // The dashboard is the console's home, so it is current only on its own address.
    ...(segment === "" ? { exact: true as const } : {}),
  }));
  const roleNames = adminMessages(locale).roles;
  const roleLabel = roles.map((role) => roleNames[role]).join(", ") || undefined;
  const name = user ? ((await getAccountName(user).catch(() => null)) ?? user.email) : null;

  return (
    <AppShell
      homeHref={adminPath(lang)}
      languages={<LanguageSwitcher />}
      headerActions={user ? <AccountMenu lang={lang} name={name} roleLabel={roleLabel} links={[]} /> : null}
      sidebar={user ? <AdminSidebar entries={entries} email={name} roleLabel={roleLabel} /> : null}
    >
      <div className="grid min-w-0 gap-page">
        {entries.length > 0 ? <AdminNav entries={entries} className="lg:hidden" /> : null}
        {children}
      </div>
    </AppShell>
  );
}
