"use client";

import { Archive, BarChart3, Briefcase, Building2, Factory, FileText, Flag, Globe, Handshake, KeyRound, Layers, LayoutDashboard, type LucideIcon, Scale, ScrollText, Settings2, ShieldAlert, UserCog, Users, EyeOff } from "lucide-react";
import { usePathname } from "next/navigation";
import { SidebarIdentity } from "@/components/layout/sidebar-identity";
import { PhoneMenu } from "@/components/layout/phone-menu";
import { SidebarLinks, type SidebarItem } from "@/components/layout/sidebar-link";
import type { adminEntries } from "@/lib/admin/navigation";
import { isCurrent } from "@/lib/app/navigation";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { useLang } from "@/lib/i18n/use-lang";

type Segment = (typeof adminEntries)[number]["segment"];

const icons: Record<Segment, LucideIcon> = {
  "": LayoutDashboard,
  users: Users,
  organizations: Building2,
  statistics: BarChart3,
  plans: Layers,
  settings: Settings2,
  retention: Archive,
  "direct-hiring-rules": Globe,
  industries: Factory,
  occupations: Briefcase,
  legal: FileText,
  audit: ScrollText,
  staff: UserCog,
  "mfa-reset": KeyRound,
  reports: Flag,
  moderation: EyeOff,
  suspensions: ShieldAlert,
  partners: Handshake,
  appeals: Scale,
};

type Entry = { label: string; href: string; segment: Segment };

type AdminSidebarProps = {
  entries: readonly Entry[];
  email: string | null;
  roleLabel: string | undefined;
};

// The console's home is current only on its own address.
const adminItems = (pathname: string, entries: readonly Entry[]): SidebarItem[] =>
  entries.map(({ label, href, segment }) => ({
    label,
    href,
    icon: icons[segment],
    current: isCurrent(pathname, { match: href, exact: segment === "" || undefined }),
  }));

// The console navigation below 1024 px, behind the Menu button of the header.
export function AdminMenu({ homeHref, entries, name, roleLabel }: { homeHref: string; entries: readonly Entry[]; name: string | null; roleLabel?: string }) {
  const pathname = usePathname();
  return <PhoneMenu homeHref={homeHref} label={adminMessages(useLang()).administration} items={adminItems(pathname, entries)} name={name} roleLabel={roleLabel} />;
}

// The console navigation from 1024 px (below it AdminMenu), and the staff member at its foot.
export function AdminSidebar({ entries, email, roleLabel }: AdminSidebarProps) {
  const items = adminItems(usePathname(), entries);
  const lang = useLang();
  return (
    <>
      {items.length > 0 ? (
        <nav aria-label={adminMessages(lang).administration} className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
          <SidebarLinks items={items} />
        </nav>
      ) : (
        <div className="flex-1" />
      )}
      {email ? (
        <div className="border-t p-3">
          <SidebarIdentity title={email} detail={roleLabel} className="px-2 py-1.5" />
        </div>
      ) : null}
    </>
  );
}
