import { Waypoints } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { FormButton } from "@/components/forms/form-button";
import { NativeSelect } from "@/components/forms/native-select";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { corridorPath, corridorsPath, countText, countryName, networkPath, workforceText } from "@/lib/corridors/presentation";
import type { CorridorList, CorridorRow } from "@/lib/dal/corridors";
import { intlLocale, type Locale } from "@/lib/i18n/locale";
import { corridorMessages } from "@/lib/i18n/messages/public/corridors";
import { loginPath } from "@/lib/routes";

type Country = { code: string; name: string };
type Filters = { source?: string; destination?: string };

// The countries that occur on one side of the listed corridors, by name in the page's language, for the filters.
function sideCountries(corridors: readonly CorridorRow[], side: "source" | "destination", lang: Locale): Country[] {
  const byCode = new Map(corridors.map((row) => [row[`${side}_country`], countryName(row[`${side}_country`], row[`${side}_name`], lang)]));
  return [...byCode].map(([code, name]) => ({ code, name })).sort((a, b) => a.name.localeCompare(b.name, intlLocale(lang)));
}

// The two countries of a corridor, source first; in an RTL page the arrow points to the left.
export function CorridorName({ lang, row }: { lang: Locale; row: Pick<CorridorRow, "source_country" | "source_name" | "destination_country" | "destination_name"> }) {
  return (
    <>
      {countryName(row.source_country, row.source_name, lang)} <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
      <span className="sr-only">{corridorMessages(lang).to}</span> {countryName(row.destination_country, row.destination_name, lang)}
    </>
  );
}

function CountrySelect({ id, name, label, any, countries, value }: { id: string; name: string; label: string; any: string; countries: Country[]; value?: string }) {
  return (
    <div className="grid gap-2 sm:w-64">
      <label htmlFor={id} className="text-small leading-snug font-medium">
        {label}
      </label>
      <NativeSelect id={id} name={name} defaultValue={value ?? ""}>
        <option value="">{any}</option>
        {countries.map(({ code, name: countryName }) => (
          <option key={code} value={code}>
            {countryName}
          </option>
        ))}
      </NativeSelect>
    </div>
  );
}

// The workers available are shown to signed-in users only (OPEN_QUESTIONS.md P26): the database answers a visitor no
// range, and signInHref (the login page that returns here) is set then.
export function WorkersAvailable({ lang, range, signInHref }: { lang: Locale; range: string | null; signInHref: string | null }) {
  return signInHref ? (
    <TextLink href={signInHref} className="font-normal">
      {corridorMessages(lang).signInToSee}
    </TextLink>
  ) : (
    workforceText(range, lang)
  );
}

export function signInHrefFor(lang: string, requiresSignIn: boolean, path: string): string | null {
  return requiresSignIn ? loginPath(lang, path) : null;
}

// A corridor as one compact card: the two countries and its three figures, as the brief lists them (section 18).
export function CorridorFigures({
  lang,
  row,
  minCount,
  signInHref,
}: {
  lang: Locale;
  row: Pick<CorridorRow, "recruitment_partners" | "staffing_partners" | "workers_available">;
  minCount: number;
  signInHref: string | null;
}) {
  const t = corridorMessages(lang);
  const items = [
    { label: t.workersAvailable, value: <WorkersAvailable lang={lang} range={row.workers_available} signInHref={signInHref} /> },
    { label: t.recruitmentPartners, value: countText(row.recruitment_partners, minCount, lang) },
    { label: t.staffingPartners, value: countText(row.staffing_partners, minCount, lang) },
  ];
  return (
    <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-3">
      {items.map(({ label, value }) => (
        <div key={label} className="grid gap-0.5">
          <dt className="text-small text-muted-foreground">{label}</dt>
          <dd className="text-body font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// The index of the listed corridors with its two filters, which are plain GET parameters (the page is rendered per request).
export function CorridorList({ lang, list, filters }: { lang: Locale; list: CorridorList; filters: Filters }) {
  const t = corridorMessages(lang);
  const shown = list.corridors.filter(
    (row) => (!filters.source || row.source_country === filters.source) && (!filters.destination || row.destination_country === filters.destination),
  );
  const filtered = filters.source !== undefined || filters.destination !== undefined;
  const destination = filters.destination ? list.corridors.find((row) => row.destination_country === filters.destination) : undefined;
  const signInHref = signInHrefFor(lang, list.workforce_requires_sign_in, corridorsPath(lang));

  return (
    <div className="grid gap-6">
      <form action={corridorsPath(lang)} method="get" role="search" aria-label={t.index.filter} className="flex flex-wrap items-end gap-3">
        <CountrySelect
          id="corridor-destination"
          name="destination"
          label={t.index.destinationCountry}
          any={t.index.allDestinations}
          countries={sideCountries(list.corridors, "destination", lang)}
          value={filters.destination}
        />
        <CountrySelect
          id="corridor-source"
          name="source"
          label={t.index.sourceCountry}
          any={t.index.allSources}
          countries={sideCountries(list.corridors, "source", lang)}
          value={filters.source}
        />
        <FormButton type="submit" variant="secondary" className="w-auto">
          {t.index.applyFilters}
        </FormButton>
      </form>

      {destination ? (
        <p>
          <TextLink href={networkPath(lang, destination.destination_country)}>
            {t.seeNetwork(countryName(destination.destination_country, destination.destination_name, lang))}
          </TextLink>
        </p>
      ) : null}

      {shown.length === 0 ? (
        <div role="status">
          <EmptyState
            icon={Waypoints}
            title={filtered ? t.index.noMatchTitle : t.index.noneTitle}
            description={filtered ? t.index.noMatchText : t.index.noneText(list.min_count)}
          >
            {filtered ? (
              <TextLink standalone href={corridorsPath(lang)}>
                {t.index.showEvery}
              </TextLink>
            ) : null}
          </EmptyState>
        </div>
      ) : (
        <ul aria-label={t.index.corridors} className="grid gap-3 lg:grid-cols-2">
          {shown.map((row) => (
            <Card as="li" key={`${row.source_country}-${row.destination_country}`} padding="sm" className="gap-4">
              <h2 className="text-h3">
                <TextLink href={corridorPath(lang, row.source_country, row.destination_country)} tone="plain">
                  <CorridorName lang={lang} row={row} />
                </TextLink>
              </h2>
              <CorridorFigures lang={lang} row={row} minCount={list.min_count} signInHref={signInHref} />
            </Card>
          ))}
        </ul>
      )}
    </div>
  );
}
