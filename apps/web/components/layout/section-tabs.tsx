import { TabLinks } from "@/components/layout/tab-links";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { sectionTabMessages } from "@/lib/i18n/messages/common/section-tabs";
import {
  findWorkersPath,
  invitationsPath,
  jobOrdersPath,
  orgContactRequestsPath,
  partnerSubmissionsPath,
  responsesPath,
} from "@/lib/routes";

// Pages that belong together under one sidebar item, as tabs at the top of each (the sidebar item stays current on both).

export function JobOrderTabs({ lang, slug, current }: { lang: string; slug: string; current: "job-orders" | "invitations" }) {
  const nav = navigationMessages(lang).app;
  const t = sectionTabMessages(lang);
  return (
    <TabLinks
      label={nav.jobOrders}
      items={[
        { key: "job-orders", href: jobOrdersPath(lang, slug), label: t.openJobOrders, current: current === "job-orders" },
        { key: "invitations", href: invitationsPath(lang, slug), label: t.invitations, current: current === "invitations" },
      ]}
    />
  );
}

// Submissions only while candidate submissions are released: until then Responses has no tab row.
export function ResponseTabs({
  lang,
  slug,
  current,
  submissions,
}: {
  lang: string;
  slug: string;
  current: "responses" | "submissions";
  submissions: boolean;
}) {
  if (!submissions) return null;
  const nav = navigationMessages(lang).app;
  return (
    <TabLinks
      label={nav.responses}
      items={[
        { key: "responses", href: responsesPath(lang, slug), label: nav.responses, current: current === "responses" },
        { key: "submissions", href: partnerSubmissionsPath(lang, slug), label: nav.submissions, current: current === "submissions" },
      ]}
    />
  );
}

export function WorkerTabs({ lang, slug, current }: { lang: string; slug: string; current: "find-workers" | "contact-requests" }) {
  const nav = navigationMessages(lang).app;
  return (
    <TabLinks
      label={nav.findWorkers}
      items={[
        { key: "find-workers", href: findWorkersPath(lang, slug), label: sectionTabMessages(lang).searchWorkers, current: current === "find-workers" },
        { key: "contact-requests", href: orgContactRequestsPath(lang, slug), label: nav.contactRequests, current: current === "contact-requests" },
      ]}
    />
  );
}
