import { AdminNav } from "@/components/admin/admin-nav";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { planPageMessages } from "@/lib/i18n/messages/admin/plan-pages";
import { adminPath } from "@/lib/routes";

// The two pages of the plan editor, as tabs under the page title (FR-R2 AC11).
export function PlanEditorTabs({ lang }: { lang: string }) {
  const t = planPageMessages(lang);
  return (
    <AdminNav
      label={adminMessages(lang).nav.plans}
      entries={[
        { label: t.tabs.plans, href: adminPath(lang, "plans"), exact: true },
        { label: t.tabs.overrides, href: adminPath(lang, "plans/overrides") },
      ]}
    />
  );
}
