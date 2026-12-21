import { Network as NetworkIcon } from "lucide-react";
import { EmptyState } from "@/components/feedback/empty-state";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/layout/card";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ImmigrationNotice } from "@/components/public/immigration-notice";
import { signInHrefFor, WorkersAvailable } from "@/components/corridors/corridor-list";
import { corridorsPath, countText, countryName, industryName, networkPath } from "@/lib/corridors/presentation";
import type { Network } from "@/lib/dal/corridors";
import { countryInSentence, formatDateTime } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { corridorMessages } from "@/lib/i18n/messages/public/corridors";

type Occupation = Network["industries"][number]["occupations"][number];

function Figure({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="grid gap-0.5">
      <dt className="text-small text-muted-foreground">{label}</dt>
      <dd className="text-body font-semibold">{value}</dd>
    </div>
  );
}

function Countries({ lang, label, countries, minCount }: { lang: Locale; label: string; countries: Occupation["recruitment_sources"]; minCount: number }) {
  const t = corridorMessages(lang).network;
  return (
    <div className="grid gap-1">
      <h4 className="text-small text-muted-foreground">{label}</h4>
      {countries.length > 0 ? (
        <ul className="grid gap-0.5 text-body">
          {countries.map(({ code, name, partners }) => (
            <li key={code}>{t.countryCompanies(countryName(code, name, lang), partners)}</li>
          ))}
        </ul>
      ) : (
        <p className="text-body">{t.noCountry(minCount)}</p>
      )}
    </div>
  );
}

// The network of one destination country as the brief draws it (section 19: Germany, Manufacturing, Welders): per industry
// and occupation the recruitment network by source country, the staffing network by the country the companies are based
// in, and the workers available. A list, not a map: the interactive map comes later.
export function NetworkView({ lang, network, directories }: { lang: Locale; network: Network; directories: boolean }) {
  const t = corridorMessages(lang);
  const min = network.min_count;
  const destination = countryName(network.destination_country, network.destination_name, lang);
  // English names a country after a preposition with its article; the other languages name it alone.
  const inSentence = lang === "en" ? countryInSentence(network.destination_country, destination) : destination;
  const signInHref = signInHrefFor(lang, network.workforce_requires_sign_in, networkPath(lang, network.destination_country));
  return (
    <PageContainer layout="page" className="grid max-w-5xl gap-8">
      <PageHeader
        className="animate-rise"
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: t.index.title, href: corridorsPath(lang) },
              { label: t.network.breadcrumb(destination) },
            ]}
          />
        }
        title={t.network.title(destination)}
        description={t.network.description(inSentence)}
      />

      {network.industries.length === 0 ? (
        <div role="status">
          <EmptyState
            icon={NetworkIcon}
            title={t.network.emptyTitle(destination)}
            description={t.network.emptyText(min)}
          >
            <TextLink standalone href={corridorsPath(lang)}>
              {t.network.seeAll}
            </TextLink>
          </EmptyState>
        </div>
      ) : (
        network.industries.map((industry) => (
          <section key={industry.code} aria-labelledby={`industry-${industry.code}`} className="grid gap-4 border-t pt-6">
            <div className="grid gap-3">
              <h2 id={`industry-${industry.code}`} className="text-h2">
                {industryName(industry.code, industry.name, lang)}
              </h2>
              <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-3">
                <Figure label={t.workersAvailable} value={<WorkersAvailable lang={lang} range={industry.workers_available} signInHref={signInHref} />} />
                <Figure label={t.recruitmentPartners} value={countText(industry.recruitment_partners, min, lang)} />
                <Figure label={t.staffingPartners} value={countText(industry.staffing_partners, min, lang)} />
              </dl>
            </div>
            {industry.occupations.length > 0 ? (
              <ul aria-label={t.network.occupationsIn(industryName(industry.code, industry.name, lang))} className="grid gap-3 lg:grid-cols-2">
                {industry.occupations.map((occupation) => (
                  <Card as="li" key={occupation.code} padding="sm" className="gap-4">
                    <h3 className="text-h3">{occupation.label}</h3>
                    <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-3">
                      <Figure label={t.workersAvailable} value={<WorkersAvailable lang={lang} range={occupation.workers_available} signInHref={signInHref} />} />
                      <Figure label={t.recruitmentPartners} value={countText(occupation.recruitment_partners, min, lang)} />
                      <Figure label={t.staffingPartners} value={countText(occupation.staffing_partners, min, lang)} />
                    </dl>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Countries lang={lang} label={t.network.recruitmentBySource} countries={occupation.recruitment_sources} minCount={min} />
                      <Countries lang={lang} label={t.network.staffingByBase} countries={occupation.staffing_bases} minCount={min} />
                    </div>
                  </Card>
                ))}
              </ul>
            ) : null}
          </section>
        ))
      )}

      <div className="grid gap-2 text-small text-muted-foreground">
        <p>{t.network.footnote(min)}</p>
        {network.refreshed_at ? <p>{t.figuresAsOf(formatDateTime(network.refreshed_at, lang))}</p> : null}
      </div>

      {directories ? <ImmigrationNotice lang={lang} /> : null}
    </PageContainer>
  );
}
