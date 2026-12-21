import { CircleUser } from "lucide-react";
import { LogoutButton } from "@/components/auth/logout-button";
import { MenuDisclosure } from "@/components/layout/menu-disclosure";
import { NavLink } from "@/components/layout/nav-link";
import type { NavLink as Entry } from "@/lib/app/navigation";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";

// name is the account name (the passport name, or the display name), else the email address.
type AccountPanelProps = { name: string | null; roleLabel?: string; links: readonly Entry[] };

// Who is signed in, the pages that belong to the person rather than to the organisation, and the way out.
export function AccountPanel({ name, roleLabel, links }: AccountPanelProps) {
  return (
    <div className="grid gap-1">
      {name ? (
        <div className="mb-1 border-b px-3 pt-2 pb-3">
          <p className="font-medium [overflow-wrap:anywhere]">{name}</p>
          {roleLabel ? <p className="text-small text-muted-foreground">{roleLabel}</p> : null}
        </div>
      ) : null}
      {links.length > 0 ? (
        <ul className="grid gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink link={link} />
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-1 border-t pt-2">
        <LogoutButton className="w-full" />
      </div>
    </div>
  );
}

export function AccountMenu({ lang, className, ...panel }: AccountPanelProps & { lang: string; className?: string }) {
  return (
    <MenuDisclosure label={navigationMessages(lang).app.account} icon={<CircleUser aria-hidden className="size-5" />} className={className}>
      <AccountPanel {...panel} />
    </MenuDisclosure>
  );
}
