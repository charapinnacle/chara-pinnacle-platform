import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import type { PlatformCounts } from "@/lib/dal/admin-overview";
import { formatCount } from "@/lib/i18n/format";
import { adminPath } from "@/lib/routes";

type Row = { label: string; value: number };
type Group = { id: string; title: string; rows: Row[]; link: { href: string; label: string } };

// The whole platform at a glance (admin_platform_counts): three compact lists of counts, each leading to the console page
// that lists them. Sign-ins are the people who signed in within the period, whatever they did after.
export function PlatformFigures({ lang, counts: c, partners }: { lang: string; counts: PlatformCounts; partners: boolean }) {
  const groups: Group[] = [
    {
      id: "people",
      title: "People",
      rows: [
        { label: "Users in all", value: c.usersTotal },
        { label: "Workers", value: c.workers },
        { label: "Company users", value: c.companyUsers },
        { label: "No account type chosen yet", value: c.usersWithoutKind },
        { label: "Signed in, last 24 hours", value: c.signedIn24h },
        { label: "Signed in, last 7 days", value: c.signedIn7d },
        { label: "Signed in, last 30 days", value: c.signedIn30d },
        { label: "New, last 7 days", value: c.newUsers7d },
        { label: "New, last 30 days", value: c.newUsers30d },
      ],
      link: { href: adminPath(lang, "users"), label: "Open users" },
    },
    {
      id: "companies",
      title: "Companies",
      rows: [
        { label: "Employers", value: c.employers },
        { label: "Recruitment companies", value: c.recruitmentCompanies },
        { label: "Staffing companies", value: c.staffingCompanies },
        { label: "Partners listed", value: c.partnersListed },
        { label: "Partners waiting for review", value: c.partnersWaiting },
        { label: "Partners still onboarding", value: c.partnersOnboarding },
        { label: "Partners declined", value: c.partnersDeclined },
        { label: "Paid or trial subscriptions", value: c.activeSubscriptions },
      ],
      link: partners
        ? { href: adminPath(lang, "partners"), label: "Open partner reviews" }
        : { href: adminPath(lang, "organizations"), label: "Open organisations" },
    },
    {
      id: "marketplace",
      title: "Jobs and workforce",
      rows: [
        { label: "Open vacancies", value: c.openVacancies },
        { label: "Applications in all", value: c.applicationsTotal },
        { label: "Applications, last 30 days", value: c.applications30d },
        { label: "Open workforce requirements", value: c.openRequirements },
        { label: "Partner responses to requirements", value: c.partnerResponses },
        { label: "Workers who can be found", value: c.searchableWorkers },
      ],
      link: { href: adminPath(lang, "statistics"), label: "Open statistics" },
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
                <dd className="text-body font-medium tabular-nums">{formatCount(value)}</dd>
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
