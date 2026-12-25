import { Notice } from "@/components/forms/notice";
import type { ApplicantSnapshot } from "@/lib/applicants/snapshot";
import { formatDate, formatShortDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { applicantsMessages } from "@/lib/i18n/messages/company/applicants";
import { rich } from "@/lib/i18n/rich";

type Names = Record<string, string>;

type ProfileSnapshotProps = {
  lang: Locale;
  snapshot: ApplicantSnapshot;
  coverNote: string | null;
  submittedAt: string;
  changed: boolean | null;
  countries: Names;
  languages: Names;
};

function availabilityText({ availability, available_from }: ApplicantSnapshot, lang: Locale): string | null {
  const t = applicantsMessages(lang).profile;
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

// The profile as the application stored it, never the live one: the indicator only says that the live profile differs.
// Dates of birth, nationality and the like are not in the snapshot at all.
export function ProfileSnapshot({ lang, snapshot, coverNote, submittedAt, changed, countries, languages }: ProfileSnapshotProps) {
  const t = applicantsMessages(lang).profile;
  const country = (code: string) => countries[code] ?? code;
  const availability = availabilityText(snapshot, lang);
  const experience = snapshot.years_experience;
  return (
    <section aria-labelledby="profile-heading" className="grid gap-3">
      <div className="grid gap-1">
        <h2 id="profile-heading" className="text-h2">
          {t.heading}
        </h2>
        <p className="text-small text-muted-foreground">
          {rich(t.submittedOn(formatShortDate(submittedAt, lang)), { time: (chunk) => <time dateTime={submittedAt}>{chunk}</time> })}
        </p>
      </div>
      {changed ? (
        <Notice tone="info" role="status">
          {t.changed}
        </Notice>
      ) : null}
      <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {snapshot.headline ? <Row label={t.headline}>{snapshot.headline}</Row> : null}
        {snapshot.occupation ? <Row label={t.occupation}>{snapshot.occupation}</Row> : null}
        {snapshot.current_country ? <Row label={t.country}>{country(snapshot.current_country)}</Row> : null}
        {snapshot.current_city ? <Row label={t.city}>{snapshot.current_city}</Row> : null}
        {experience != null ? <Row label={t.experience}>{t.years(experience)}</Row> : null}
        {availability ? <Row label={t.availability}>{availability}</Row> : null}
        {snapshot.skills.length > 0 ? (
          <Row label={t.skills}>
            <ul className="flex flex-wrap gap-x-3 gap-y-1">
              {snapshot.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Row>
        ) : null}
        {snapshot.languages.length > 0 ? (
          <Row label={t.languages}>
            <ul>
              {snapshot.languages.map(({ code, level }) => (
                <li key={code}>
                  {languages[code] ?? code}, {level}
                </li>
              ))}
            </ul>
          </Row>
        ) : null}
        {snapshot.preferred_countries.length > 0 ? (
          <Row label={t.preferredCountries}>{snapshot.preferred_countries.map(country).join(", ")}</Row>
        ) : null}
        {snapshot.work_authorizations.length > 0 ? (
          <Row label={t.workAuthorization}>
            <ul>
              {snapshot.work_authorizations.map(({ country: code, expires_on }) => (
                <li key={code}>{expires_on ? t.validUntil(country(code), formatDate(expires_on, lang)) : country(code)}</li>
              ))}
            </ul>
          </Row>
        ) : null}
      </dl>
      {coverNote ? (
        <div className="grid gap-1">
          <h3 className="text-small text-muted-foreground">{t.coverNote}</h3>
          <p className="wrap-anywhere whitespace-pre-line">{coverNote}</p>
        </div>
      ) : null}
    </section>
  );
}
