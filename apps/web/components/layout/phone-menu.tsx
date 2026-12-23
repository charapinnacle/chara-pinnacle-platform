"use client";

import { LogoutButton } from "@/components/auth/logout-button";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { SidebarLinks, type SidebarItem } from "@/components/layout/sidebar-link";
import { SiteMenu } from "@/components/layout/site-menu";

type PhoneMenuProps = {
  homeHref: string;
  // The accessible name of the navigation.
  label: string;
  items: readonly SidebarItem[];
  name: string | null;
  roleLabel?: string;
  accountItems?: readonly SidebarItem[];
  // What stands between the pages and the account: the organisations of a person in several.
  children?: React.ReactNode;
};

// The menu of the signed-in area and the console below 1024 px, where the sidebar is not shown: its links over the whole
// screen, and the account with the languages and the way out at the foot. An account link that is already among the pages is left out.
export function PhoneMenu({ homeHref, label, items, name, roleLabel, accountItems = [], children }: PhoneMenuProps) {
  const further = accountItems.filter(({ href }) => !items.some((item) => item.href === href));
  return (
    <SiteMenu homeHref={homeHref} className="lg:hidden">
      <div className="grid gap-4">
        {items.length > 0 ? (
          <nav aria-label={label}>
            <SidebarLinks items={items} linkClassName="min-h-11 text-base" />
          </nav>
        ) : null}
        {children}
      </div>
      <div className="mt-auto pt-6">
        <div className="grid gap-3 border-t pt-4">
          {name ? (
            <div className="px-3">
              <p className="font-medium [overflow-wrap:anywhere]">{name}</p>
              {roleLabel ? <p className="text-small text-muted-foreground">{roleLabel}</p> : null}
            </div>
          ) : null}
          {further.length > 0 ? <SidebarLinks items={further} linkClassName="min-h-11 text-base" /> : null}
          <LanguageSwitcher />
          <LogoutButton className="w-full" />
        </div>
      </div>
    </SiteMenu>
  );
}
