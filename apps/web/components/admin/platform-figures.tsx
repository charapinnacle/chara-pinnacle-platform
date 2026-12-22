import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import type { PlatformCounts } from "@/lib/dal/admin-overview";
import { formatCount } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { adminDashboardMessages } from "@/lib/i18n/messages/admin/dashboard";
import { adminPath } from "@/lib/routes";

type Row = { label: string; value: number };
type Group = { id: string; title: string; rows: Row[]; link: { href: string; label: string } };

// The whole platform at a glance (admin_platform_counts): three compact lists of counts, each leading to the console page
// that lists them. Sign-ins are the people who signed in within the period, whatever they did after.
export function PlatformFigures({ lang, counts: c, partners }: { lang: string; counts: PlatformCounts; partners: boolean }) {
  const t = adminDashboardMessages(lang).figures;
  const groups: Group[] = [
    {
      id: "people",
      title: t.people,
      rows: [
        { label: t.usersTotal, value: c.usersTotal },
        { label: t.workers, value: c.workers },
        { label: t.companyUsers, value: c.companyUsers },
        { label: t.usersWithoutKind, value: c.usersWithoutKind },
        { label: t.signedIn24h, value: c.signedIn24h },
        { label: t.signedIn7d, value: c.signedIn7d },
        { label: t.signedIn30d, value: c.signedIn30d },
        { label: t.newUsers7d, value: c.newUsers7d },
        { label: t.newUsers30d, value: c.newUsers30d },
      ],
      link: { href: adminPath(lang, "users"), label: t.openUsers },
    },
    {
      id: "companies",
      title: t.companies,
      rows: [
        { label: t.employers, value: c.employers },
        { label: t.recruitmentCompanies, value: c.recruitmentCompanies },
        { label: t.staffingCompanies, value: c.staffingCompanies },
        { label: t.partnersListed, value: c.partnersListed },
        { label: t.partnersWaiting, value: c.partnersWaiting },
        { label: t.partnersOnboarding, value: c.partnersOnboarding },
        { label: t.partnersDeclined, value: c.partnersDeclined },
        { label: t.activeSubscriptions, value: c.activeSubscriptions },
      ],
      link: partners
        ? { href: adminPath(lang, "partners"), label: t.openPartnerReviews }
        : { href: adminPath(lang, "organizations"), label: t.openOrganizations },
    },
    {
      id: "marketplace",
      title: t.jobs,
      rows: [
        { label: t.openVacancies, value: c.openVacancies },
        { label: t.applicationsTotal, value: c.applicationsTotal },
        { label: t.applications30d, value: c.applications30d },
        { label: t.openRequirements, value: c.openRequirements },
        { label: t.partnerResponses, value: c.partnerResponses },
        { label: t.searchableWorkers, value: c.searchableWorkers },
      ],
      link: { href: adminPath(lang, "statistics"), label: t.openStatistics },
    },
  ];

  return (
    <div className="animate-stagger grid items-start gap-4 lg:grid-cols-3">
      {groups.map(({ id, title, rows, link }) => (
        <Card key={id} as="section" aria-labelledby={`figures-${id}`} className="gap-2">
          <h3 id={`figures-${id}`} className="text-h3">
            {title}
          </h3>
          <dl className="grid divide-y">
            {rows.map(({ label, value }) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-1.5">
                <dt className="text-small text-muted-foreground">{label}</dt>
                <dd className="text-body font-medium tabular-nums">{formatCount(value, asLocale(lang))}</dd>
              </div>
            ))}
          </dl>
          <TextLink standalone href={link.href}>
            {link.label}
          </TextLink>
        </Card>
      ))}
    </div>
  );
}
