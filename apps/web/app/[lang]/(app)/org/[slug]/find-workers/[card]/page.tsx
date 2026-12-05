import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { FullProfileDocumentButton } from "@/components/find-workers/full-profile-document-button";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { organizationCrumb } from "@/lib/app/navigation";
import { getWorkerFullProfile, type WorkerFullProfile } from "@/lib/dal/full-profile";
import { periodText } from "@/lib/find-workers/card";
import { educationYears } from "@/lib/passport/education";
import { getCountries, getLanguages } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { billingPath, findWorkersPath } from "@/lib/routes";

export const metadata: Metadata = { title: "Worker profile", robots: { index: false } };

const refusalTexts: Record<string, string> = {
  plan: "Full worker profiles are part of the paid plans that include Find Workers.",
  rate_limited: "Too many profiles opened in a short time. Please wait a minute and try again.",
  direct_hiring_blocked: "Direct hiring from this worker's country to your country is not allowed, so the full profile is not shown.",
  direct_hiring_partner_required:
    "Hiring from this worker's country to your country needs a licensed recruitment partner, so the full profile is not shown.",
};

function availabilityText({ availability, available_from }: WorkerFullProfile): string | null {
  if (availability === "now") return "Available now";
  if (availability === "from_date" && available_from) return `Available from ${formatDate(available_from)}`;
  return availability === "unavailable" ? "Not available" : null;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-0.5">
      <dt className="text-small text-muted-foreground">{label}</dt>
      <dd className="font-medium wrap-anywhere">{children}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card as="section" padding="lg" elevated className="gap-4 rounded-2xl">
      <h2 className="text-h3">{title}</h2>
      {children}
    </Card>
  );
}

// The full profile of a worker who made it visible (owner decision 2026-12-05). Opening this page is written to the
// worker's access log by the database; the worker can turn the full profile off at any time, after which the page is
// not found.
export default async function WorkerFullProfilePage({ params }: PageProps<"/[lang]/org/[slug]/find-workers/[card]">) {
  const { lang, slug, card } = await params;
  if (!(await isReleased("release_find_workers"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: "either" });
  if (!/^[0-9a-f-]{36}$/i.test(card)) notFound();
  const [result, countries, languages] = await Promise.all([getWorkerFullProfile(organization.id, card), getCountries(), getLanguages()]);
  if (result.state === "not_found") notFound();

  const breadcrumb = (
    <Breadcrumbs
      items={[organizationCrumb(lang, organization), { label: "Find workers", href: findWorkersPath(lang, slug) }, { label: "Worker profile" }]}
    />
  );
  if (result.state === "refused") {
    return (
      <div className="grid w-full max-w-3xl gap-section">
        <PageHeader title="Worker profile" breadcrumb={breadcrumb} />
        <Notice tone="warning" role="alert">
          <p>{refusalTexts[result.reason] ?? "This profile cannot be opened."}</p>
          {result.reason === "plan" && organization.role !== "member" ? (
            <TextLink href={billingPath(lang, slug)} className="mt-2">
              See plans
            </TextLink>
          ) : null}
        </Notice>
      </div>
    );
  }

  const profile = result.profile;
  const countryName = (code: string) => countries.find((country) => country.code === code)?.name ?? code;
  const languageName = (code: string) => languages.find((language) => language.code === code)?.name ?? code;
  const place = [profile.current_city, countryName(profile.current_country)].filter(Boolean).join(", ");
  const availability = availabilityText(profile);
  const hasOverview =
    profile.occupation !== null ||
    profile.years_experience !== null ||
    availability !== null ||
    profile.preferred_countries.length > 0 ||
    profile.skills.length > 0 ||
    profile.languages.length > 0;

  return (
    <div className="grid w-full max-w-4xl gap-section">
      <PageHeader
        title={`${profile.first_name} ${profile.last_name}`}
        description={[profile.headline, place].filter(Boolean).join(" · ")}
        breadcrumb={breadcrumb}
      />
      <Notice tone="info" role="note">
        This worker chose to show the full profile to companies. Your opening and any download appear in the worker&apos;s access log.
        Use these details only for recruitment.
      </Notice>

      {hasOverview ? (
        <Block title="Overview">
        <dl className="grid gap-4 sm:grid-cols-2">
          {profile.occupation ? <Row label="Occupation">{profile.occupation}</Row> : null}
          {profile.years_experience !== null ? (
            <Row label="Experience">{profile.years_experience === 1 ? "1 year" : `${profile.years_experience} years`}</Row>
          ) : null}
          {availability ? <Row label="Availability">{availability}</Row> : null}
          {profile.preferred_countries.length > 0 ? (
            <Row label="Wants to work in">{profile.preferred_countries.map(countryName).join(", ")}</Row>
          ) : null}
          {profile.skills.length > 0 ? <Row label="Skills">{profile.skills.join(", ")}</Row> : null}
          {profile.languages.length > 0 ? (
            <Row label="Languages">{profile.languages.map(({ code, level }) => `${languageName(code)} (${level})`).join(", ")}</Row>
          ) : null}
        </dl>
        </Block>
      ) : null}

      {profile.employment_history.length > 0 ? (
        <Block title="Employment history">
          <ul className="grid gap-3">
            {profile.employment_history.map((job) => (
              <li key={`${job.role}-${job.from_month}`} className="grid gap-0.5">
                <p className="font-medium">
                  {job.role}
                  {job.employer_name ? `, ${job.employer_name}` : ""}
                </p>
                <p className="text-small text-muted-foreground">
                  {countryName(job.country_code)} · {periodText(job.from_month, job.to_month)}
                </p>
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {profile.education.length > 0 ? (
        <Block title="Education">
          <ul className="grid gap-3">
            {profile.education.map((item) => (
              <li key={`${item.institution}-${item.qualification}`} className="grid gap-0.5">
                <p className="font-medium">
                  {item.qualification}
                  {item.field_of_study ? `, ${item.field_of_study}` : ""}
                </p>
                <p className="text-small text-muted-foreground">
                  {[item.institution, educationYears({ startYear: item.start_year, endYear: item.end_year })].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {profile.training.length > 0 ? (
        <Block title="Training and qualifications">
          <ul className="grid gap-3">
            {profile.training.map((item) => (
              <li key={`${item.course}-${item.year_completed}`} className="grid gap-0.5">
                <p className="font-medium">{item.course}</p>
                <p className="text-small text-muted-foreground">
                  {[item.provider, String(item.year_completed)].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {profile.work_authorizations.length > 0 ? (
        <Block title="Work authorisation">
          <ul className="grid gap-1">
            {profile.work_authorizations.map(({ country, expires_on }) => (
              <li key={country}>
                {countryName(country)}
                {expires_on ? <span className="text-muted-foreground"> · until {formatDate(expires_on)}</span> : null}
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      <Block title="Documents">
        {profile.documents.length === 0 ? (
          <p className="text-body text-muted-foreground">This worker has not uploaded a CV or certificate yet.</p>
        ) : (
          <ul className="grid gap-3">
            {profile.documents.map((document) => (
              <li key={document.id} className="flex flex-wrap items-center justify-between gap-3">
                <div className="grid gap-0.5">
                  <p className="font-medium wrap-anywhere">{document.title}</p>
                  <p className="text-small text-muted-foreground">{document.type === "cv" ? "CV" : "Certificate"}</p>
                </div>
                <FullProfileDocumentButton slug={slug} cardId={profile.card_id} documentId={document.id} title={document.title} />
              </li>
            ))}
          </ul>
        )}
      </Block>
    </div>
  );
}
