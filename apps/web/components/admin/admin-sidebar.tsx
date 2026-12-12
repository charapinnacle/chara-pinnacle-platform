"use client";

import { Archive, BarChart3, Briefcase, Building2, Factory, FileText, Flag, Globe, Handshake, KeyRound, Layers, LayoutDashboard, type LucideIcon, Scale, ScrollText, Settings2, ShieldAlert, UserCog, Users, EyeOff } from "lucide-react";
import { usePathname } from "next/navigation";
import { SidebarIdentity } from "@/components/layout/sidebar-identity";
import { SidebarLink } from "@/components/layout/sidebar-link";
import type { adminEntries } from "@/lib/admin/navigation";
import { isCurrent } from "@/lib/app/navigation";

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

type AdminSidebarProps = {
  entries: readonly { label: string; href: string; segment: Segment }[];
  email: string | null;
  roleLabel: string | undefined;
};

// The console navigation from 1024 px (below it AdminNav, a grid under the header), and the staff member at its foot.
export function AdminSidebar({ entries, email, roleLabel }: AdminSidebarProps) {
  const pathname = usePathname();
  return (
    <>
      {entries.length > 0 ? (
        <nav aria-label="Administration" className="min-h-0 flex-1 overflow-y-auto px-3 py-2">
          <ul className="grid gap-1">
            {entries.map(({ label, href, segment }) => (
              <li key={href}>
                <SidebarLink
                  href={href}
                  label={label}
                  icon={icons[segment]}
                  current={isCurrent(pathname, { match: href, exact: segment === "" || undefined })}
                />
              </li>
            ))}
          </ul>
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
