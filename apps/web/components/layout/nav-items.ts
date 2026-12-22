import {
  Bookmark,
  Building,
  Building2,
  BriefcaseBusiness,
  ChartColumn,
  ClipboardList,
  CreditCard,
  FileText,
  Handshake,
  Flag,
  IdCard,
  Inbox,
  LayoutDashboard,
  type LucideIcon,
  MessageSquare,
  Search,
  Send,
  Settings,
  UserRoundCheck,
  UserRoundSearch,
  Users,
  UsersRound,
} from "lucide-react";
import type { SidebarItem } from "@/components/layout/sidebar-link";
import { isCurrent, type NavIcon, type NavLink } from "@/lib/app/navigation";

const icons: Record<NavIcon, LucideIcon> = {
  dashboard: LayoutDashboard,
  jobs: Search,
  saved: Bookmark,
  applications: Send,
  passport: IdCard,
  organisation: LayoutDashboard,
  vacancies: BriefcaseBusiness,
  applicants: Users,
  team: UsersRound,
  workforce: Building2,
  requirements: ClipboardList,
  jobOrders: BriefcaseBusiness,
  employers: Building,
  workers: UserRoundSearch,
  contactRequests: Handshake,
  invitations: Inbox,
  responses: FileText,
  submissions: UserRoundCheck,
  analytics: ChartColumn,
  messages: MessageSquare,
  billing: CreditCard,
  reports: Flag,
  settings: Settings,
};

// The links as rows of the sidebar and the phone menu, the current page marked.
export function navItems(pathname: string, links: readonly NavLink[]): SidebarItem[] {
  return links.map((link) => ({ href: link.href, label: link.label, icon: icons[link.icon], current: isCurrent(pathname, link) }));
}
