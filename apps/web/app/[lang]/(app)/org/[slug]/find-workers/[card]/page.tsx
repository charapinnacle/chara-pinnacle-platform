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
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { findWorkersMessages } from "@/lib/i18n/messages/network/find-workers";
import { findWorkersProfileMessages } from "@/lib/i18n/messages/network/find-workers-profile";
import { billingPath, findWorkersPath } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/find-workers/[card]">): Promise<Metadata> {
  return { title: findWorkersProfileMessages((await params).lang).title, robots: { index: false } };
}

function refusalText(reason: string, lang: Locale): string {
  const t = findWorkersProfileMessages(lang);
  return Object.hasOwn(t.refusals, reason) ? t.refusals[reason as keyof typeof t.refusals] : t.cannotOpen;
}

function availabilityText({ availability, available_from }: WorkerFullProfile, lang: Locale): string | null {
  const t = findWorkersProfileMessages(lang);
  if (availability === "now") return t.availableNow;
  if (availability === "from_date" && available_from) return t.availableFrom(formatDate(available_from, lang));
  return availability === "unavailable" ? t.notAvailable : null;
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
  const { lang: rawLang, slug, card } = await params;
  const lang = asLocale(rawLang);
  const t = findWorkersProfileMessages(lang);
  if (!(await isReleased("release_find_workers"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: "either" });
  if (!/^[0-9a-f-]{36}$/i.test(card)) notFound();
  const [result, countries, languages] = await Promise.all([getWorkerFullProfile(organization.id, card), getCountries(lang), getLanguages(lang)]);
  if (result.state === "not_found") notFound();

  const breadcrumb = (
    <Breadcrumbs
      items={[
        organizationCrumb(lang, organization),
        { label: findWorkersMessages(lang).title, href: findWorkersPath(lang, slug) },
        { label: t.title },
      ]}
    />
  );
  if (result.state === "refused") {
    return (
      <div className="grid w-full max-w-3xl gap-section">
        <PageHeader title={t.title} breadcrumb={breadcrumb} />
        <Notice tone="warning" role="alert">
          <p>{refusalText(result.reason, lang)}</p>
          {result.reason === "plan" && organization.role !== "member" ? (
            <TextLink href={billingPath(lang, slug)} className="mt-2">
              {t.seePlans}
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
  const availability = availabilityText(profile, lang);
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
        {t.notice}
      </Notice>

      {hasOverview ? (
        <Block title={t.overview}>
        <dl className="grid gap-4 sm:grid-cols-2">
          {profile.occupation ? <Row label={t.occupation}>{profile.occupation}</Row> : null}
          {profile.years_experience !== null ? <Row label={t.experience}>{t.years(profile.years_experience)}</Row> : null}
          {availability ? <Row label={t.availability}>{availability}</Row> : null}
          {profile.preferred_countries.length > 0 ? (
            <Row label={t.wantsToWorkIn}>{profile.preferred_countries.map(countryName).join(", ")}</Row>
          ) : null}
          {profile.skills.length > 0 ? <Row label={t.skills}>{profile.skills.join(", ")}</Row> : null}
          {profile.languages.length > 0 ? (
            <Row label={t.languages}>{profile.languages.map(({ code, level }) => `${languageName(code)} (${level})`).join(", ")}</Row>
          ) : null}
        </dl>
        </Block>
      ) : null}

      {profile.employment_history.length > 0 ? (
        <Block title={t.employmentHistory}>
          <ul className="grid gap-3">
            {profile.employment_history.map((job) => (
              <li key={`${job.role}-${job.from_month}`} className="grid gap-0.5">
                <p className="font-medium">
                  {job.role}
                  {job.employer_name ? `, ${job.employer_name}` : ""}
                </p>
                <p className="text-small text-muted-foreground">
                  {countryName(job.country_code)} · {periodText(job.from_month, job.to_month, lang)}
                </p>
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {profile.education.length > 0 ? (
        <Block title={t.education}>
          <ul className="grid gap-3">
            {profile.education.map((item) => (
              <li key={`${item.institution}-${item.qualification}`} className="grid gap-0.5">
                <p className="font-medium">
                  {item.qualification}
                  {item.field_of_study ? `, ${item.field_of_study}` : ""}
                </p>
                <p className="text-small text-muted-foreground">
                  {[item.institution, educationYears({ startYear: item.start_year, endYear: item.end_year }, lang)].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      {profile.training.length > 0 ? (
        <Block title={t.training}>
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
        <Block title={t.workAuthorisation}>
          <ul className="grid gap-1">
            {profile.work_authorizations.map(({ country, expires_on }) => (
              <li key={country}>
                {countryName(country)}
                {expires_on ? <span className="text-muted-foreground"> · {t.until(formatDate(expires_on, lang))}</span> : null}
              </li>
            ))}
          </ul>
        </Block>
      ) : null}

      <Block title={t.documents}>
        {profile.documents.length === 0 ? (
          <p className="text-body text-muted-foreground">{t.noDocuments}</p>
        ) : (
          <ul className="grid gap-3">
            {profile.documents.map((document) => (
              <li key={document.id} className="flex flex-wrap items-center justify-between gap-3">
                <div className="grid gap-0.5">
                  <p className="font-medium wrap-anywhere">{document.title}</p>
                  <p className="text-small text-muted-foreground">{document.type === "cv" ? t.cv : t.certificate}</p>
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
