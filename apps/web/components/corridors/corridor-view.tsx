import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/layout/card";
import { LinkButton } from "@/components/layout/link-button";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { CorridorFigures, CorridorName, signInHrefFor } from "@/components/corridors/corridor-list";
import { ImmigrationNotice } from "@/components/public/immigration-notice";
import { corridorDirectoryPaths, corridorPath, corridorsPath, countryName, industryName, networkPath } from "@/lib/corridors/presentation";
import type { Corridor } from "@/lib/dal/corridors";
import { countryInSentence, formatDateTime } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { corridorMessages } from "@/lib/i18n/messages/public/corridors";

// One corridor as the brief draws it (section 18): workers available, recruitment partners, staffing partners and
// industries. A corridor with fewer partners than the threshold shows no figure, only that it has fewer. The links into
// the directories and the immigration notice need release 2a, whose pages they open.
export function CorridorView({ lang, corridor, directories }: { lang: Locale; corridor: Corridor; directories: boolean }) {
  const t = corridorMessages(lang);
  const links = corridorDirectoryPaths(lang, corridor.source_country, corridor.destination_country);
  const source = countryName(corridor.source_country, corridor.source_name, lang);
  const destination = countryName(corridor.destination_country, corridor.destination_name, lang);
  // English names a country after a preposition with its article; the other languages name it alone.
  const inSentence = (code: string, name: string) => (lang === "en" ? countryInSentence(code, name) : name);
  return (
    <PageContainer layout="page" className="grid max-w-4xl gap-8">
      <PageHeader
        className="animate-rise"
        breadcrumb={
          <Breadcrumbs
            items={[
              { label: t.index.title, href: corridorsPath(lang) },
              { label: t.pair(source, destination) },
            ]}
          />
        }
        title={<CorridorName lang={lang} row={corridor} />}
        description={t.corridor.description(inSentence(corridor.source_country, source), inSentence(corridor.destination_country, destination))}
      />

      <Card as="section" aria-label={t.corridor.figures} padding="md" className="gap-6">
        {corridor.listed ? (
          <>
            <CorridorFigures
              lang={lang}
              row={corridor}
              minCount={corridor.min_count}
              signInHref={signInHrefFor(lang, corridor.workforce_requires_sign_in, corridorPath(lang, corridor.source_country, corridor.destination_country))}
            />
            {corridor.industries.length > 0 ? (
              <div className="grid gap-1">
                <h2 className="text-small text-muted-foreground">{t.corridor.industries}</h2>
                <p className="text-body font-semibold">
                  {corridor.industries.map(({ code, name }) => industryName(code, name, lang)).join(lang === "ar" ? "، " : ", ")}
                </p>
              </div>
            ) : null}
          </>
        ) : (
          <p className="text-body">{t.corridor.suppressed(corridor.min_count)}</p>
        )}
        {directories ? (
          <div className="flex flex-wrap gap-3">
            <LinkButton href={links.recruitment}>{t.corridor.seeRecruitment}</LinkButton>
            <LinkButton href={links.staffing} variant="secondary">
              {t.corridor.seeStaffing}
            </LinkButton>
          </div>
        ) : null}
      </Card>

      <div className="grid gap-2 text-small text-muted-foreground">
        <p>{t.corridor.footnote(corridor.min_count)}</p>
        {corridor.refreshed_at ? <p>{t.figuresAsOf(formatDateTime(corridor.refreshed_at, lang))}</p> : null}
        <p>
          <TextLink href={networkPath(lang, corridor.destination_country)}>{t.seeNetwork(destination)}</TextLink>
        </p>
      </div>

      {directories ? <ImmigrationNotice lang={lang} /> : null}
    </PageContainer>
  );
}
