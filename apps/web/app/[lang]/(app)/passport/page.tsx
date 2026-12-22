import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccessLogSection } from "@/components/access-log/access-log-section";
import { DocumentsSection } from "@/components/documents/documents-section";
import { FindWorkersPreview } from "@/components/passport/find-workers-preview";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { AuthorizationsSection } from "@/components/passport/authorizations-section";
import { BasicsForm } from "@/components/passport/basics-form";
import { CompletenessCard } from "@/components/passport/completeness-card";
import { EducationSection } from "@/components/passport/education-section";
import { EmploymentHistorySection } from "@/components/passport/employment-history-section";
import { ExperienceForm } from "@/components/passport/experience-form";
import { LanguagesSection } from "@/components/passport/languages-section";
import { OccupationForm } from "@/components/passport/occupation-form";
import { PreferredEmploymentTypesSection, PreferredIndustriesSection } from "@/components/passport/preferences-sections";
import { PreferredCountriesSection } from "@/components/passport/preferred-countries-section";
import { Section } from "@/components/layout/section";
import { SkillsSection } from "@/components/passport/skills-section";
import { TrainingSection } from "@/components/passport/training-section";
import { hasUsableCv } from "@/lib/dal/documents";
import { getPassport, getPassportLimits } from "@/lib/dal/passport";
import { getCountries, getIndustries, getLanguages, getOccupations } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { asLocale } from "@/lib/i18n/locale";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { passportPageMessages } from "@/lib/i18n/messages/worker/passport-page";
import { passportValidationMessages } from "@/lib/i18n/messages/worker/passport-validation";
import { computeCompleteness } from "@/lib/passport/completeness";
import { homePath } from "@/lib/routes";
import { todayUtc } from "@/lib/validation/passport";

export async function generateMetadata({ params }: PageProps<"/[lang]/passport">): Promise<Metadata> {
  return { title: passportPageMessages((await params).lang).title, robots: { index: false } };
}

export default async function PassportPage({ params }: PageProps<"/[lang]/passport">) {
  const { lang: rawLang } = await params;
  const lang = asLocale(rawLang);
  const t = passportPageMessages(lang);
  const sensitive = passportValidationMessages(lang).sensitiveDetails;
  const user = await requireUser(lang);
  if (user.accountKind !== "worker") redirect(homePath(lang, user.accountKind));

  const [passport, hasCv, findWorkers, limits, countries, languages, occupations, industries] = await Promise.all([
    getPassport(user.id),
    hasUsableCv(),
    isReleased("release_find_workers"),
    getPassportLimits(),
    getCountries(lang),
    getLanguages(lang),
    getOccupations(),
    getIndustries(lang),
  ]);
  if (!passport) redirect(`/${lang}/onboarding`);

  const completeness = computeCompleteness({ ...passport, hasCv }, todayUtc(), findWorkers, lang);
  const fullName = [passport.firstName, passport.lastName].filter(Boolean).join(" ");
  const initials = [passport.firstName, passport.lastName].map((part) => part.trim().charAt(0).toUpperCase()).join("") || "?";
  const countryName = countries.find((country) => country.code === passport.country)?.name;
  const links = t.links;
  const groups: { title: string; links: [string, string][] }[] = [
    {
      title: t.groups.aboutYou,
      links: [["basics", links.basics], ["occupation", links.occupation], ["skills", links.skills], ["languages", links.languages]],
    },
    {
      title: t.groups.experience,
      links: [["experience", links.experience], ["education", links.education], ["training", links.training], ["employment-history", links.employmentHistory]],
    },
    {
      title: t.groups.lookingFor,
      links: [["preferred-countries", links.countries], ["preferred-industries", links.industries], ["preferred-employment-types", links.employmentTypes], ["authorizations", links.authorizations]],
    },
    {
      title: t.groups.visibility,
      links: [...(findWorkers ? ([["find-workers", links.findWorkers]] as [string, string][]) : []), ["documents", links.documents], ["access-log", links.accessLog]],
    },
  ];
  const nav = navigationMessages(lang).app;

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.title}
        description={t.description}
        breadcrumb={<Breadcrumbs items={[{ label: nav.dashboard, href: homePath(lang, user.accountKind) }, { label: nav.editProfile }]} />}
      />

      <Card padding="lg" elevated className="flex flex-row flex-wrap items-center gap-4 rounded-2xl">
        <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-full bg-muted text-h3 font-medium">
          {initials}
        </span>
        <div className="grid min-w-0 flex-1 gap-0.5">
          <p className="text-h3 wrap-anywhere">{fullName || t.yourName}</p>
          <p className="text-body text-muted-foreground wrap-anywhere">
            {[passport.headline, [passport.city, countryName].filter(Boolean).join(", ")].filter(Boolean).join(" · ") || t.addHeadline}
          </p>
        </div>
      </Card>

      <div className="grid items-start gap-page xl:grid-cols-[minmax(0,1fr)_22rem]">
        <aside className="grid gap-page xl:sticky xl:top-24 xl:col-start-2 xl:row-start-1 xl:max-h-[calc(100dvh-7rem)] xl:overflow-y-auto">
          <nav aria-label={t.profileSections} className="hidden xl:block">
            <Card padding="lg" elevated className="gap-4 rounded-2xl">
              {groups.map((group) => (
                <div key={group.title} className="grid gap-1">
                  <p className="text-small font-medium text-muted-foreground">{group.title}</p>
                  <ul className="grid">
                    {group.links.map(([id, label]) => (
                      <li key={id}>
                        <a href={`#${id}`} className="block rounded-sm py-1 text-body hover:underline">
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Card>
          </nav>
          <Section id="completeness" title={t.sections.completeness}>
            <CompletenessCard lang={lang} completeness={completeness} />
          </Section>
        </aside>
        <div className="grid min-w-0 gap-page xl:col-start-1 xl:row-start-1">
          <GroupLabel>{t.groups.aboutYou}</GroupLabel>
          <Section id="basics" title={links.basics}>
            <BasicsForm
              countries={countries}
              initial={{
                firstName: passport.firstName,
                lastName: passport.lastName,
                headline: passport.headline ?? "",
                country: passport.country,
                city: passport.city ?? "",
              }}
            />
          </Section>
          <Section id="occupation" title={links.occupation}>
            <OccupationForm occupationId={passport.occupationId} occupations={occupations} />
          </Section>
          <Section id="skills" title={links.skills}>
            <SkillsSection skills={passport.skills} max={limits.skillsMax} />
          </Section>
          <Section id="languages" title={links.languages}>
            <LanguagesSection languages={passport.languages} options={languages} />
          </Section>
          <GroupLabel>{t.groups.experience}</GroupLabel>
          <Section id="experience" title={links.experience}>
            <ExperienceForm
              windowMonths={limits.availabilityWindowMonths}
              initial={{
                yearsExperience: passport.yearsExperience === null ? "" : String(passport.yearsExperience),
                availability: passport.availability ?? "",
                availableFrom: passport.availableFrom ?? "",
              }}
            />
          </Section>
          <Section id="education" title={links.education} description={`${t.descriptions.education} ${sensitive}`}>
            <EducationSection entries={passport.education} />
          </Section>
          <Section id="training" title={links.training} description={`${t.descriptions.training} ${sensitive}`}>
            <TrainingSection entries={passport.training} max={limits.trainingMax} />
          </Section>
          <Section
            id="employment-history"
            title={links.employmentHistory}
            description={`${t.descriptions.employmentHistory} ${sensitive}`}
          >
            <EmploymentHistorySection
              entries={passport.employmentHistory}
              countries={countries}
              max={limits.employmentHistoryMax}
            />
          </Section>
          <GroupLabel>{t.groups.lookingFor}</GroupLabel>
          <Section id="preferred-countries" title={t.sections.preferredCountries}>
            <PreferredCountriesSection selected={passport.preferredCountries} countries={countries} />
          </Section>
          <Section id="preferred-industries" title={t.sections.preferredIndustries}>
            <PreferredIndustriesSection
              selected={passport.preferredIndustries}
              industries={industries}
              max={limits.preferredIndustriesMax}
            />
          </Section>
          <Section id="preferred-employment-types" title={t.sections.preferredEmploymentTypes}>
            <PreferredEmploymentTypesSection selected={passport.preferredEmploymentTypes} />
          </Section>
          <Section id="authorizations" title={links.authorizations} description={t.descriptions.authorizations}>
            <AuthorizationsSection
              authorizations={passport.authorizations}
              countries={countries}
              expiryYears={limits.authorizationExpiryYears}
            />
          </Section>
          <GroupLabel>{t.groups.visibility}</GroupLabel>
          {findWorkers ? (
            <Section id="find-workers" title={links.findWorkers} description={t.descriptions.findWorkers}>
              <FindWorkersPreview countries={countries} languages={languages} occupations={occupations} industries={industries} />
            </Section>
          ) : null}
          <Section id="documents" title={t.sections.documents} description={t.descriptions.documents}>
            <DocumentsSection />
          </Section>
          <Section id="access-log" title={links.accessLog} description={t.descriptions.accessLog}>
            <AccessLogSection />
          </Section>
        </div>
      </div>
    </div>
  );
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return <p className="-mb-2 pt-2 text-small font-medium tracking-wide text-muted-foreground first:pt-0">{children}</p>;
}
