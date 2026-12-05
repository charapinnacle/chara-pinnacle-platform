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
import { computeCompleteness } from "@/lib/passport/completeness";
import { homePath } from "@/lib/routes";
import { todayUtc } from "@/lib/validation/passport";
import { SENSITIVE_DETAILS_NOTICE } from "@/lib/validation/passport-extensions";

export const metadata: Metadata = { title: "CHARA Worker Passport", robots: { index: false } };

export default async function PassportPage({ params }: PageProps<"/[lang]/passport">) {
  const { lang } = await params;
  const user = await requireUser(lang);
  if (user.accountKind !== "worker") redirect(homePath(lang, user.accountKind));

  const [passport, hasCv, findWorkers, limits, countries, languages, occupations, industries] = await Promise.all([
    getPassport(user.id),
    hasUsableCv(),
    isReleased("release_find_workers"),
    getPassportLimits(),
    getCountries(),
    getLanguages(),
    getOccupations(),
    getIndustries(),
  ]);
  if (!passport) redirect(`/${lang}/onboarding`);

  const completeness = computeCompleteness({ ...passport, hasCv }, todayUtc(), findWorkers);
  const fullName = [passport.firstName, passport.lastName].filter(Boolean).join(" ");
  const initials = [passport.firstName, passport.lastName].map((part) => part.trim().charAt(0).toUpperCase()).join("") || "?";
  const countryName = countries.find((country) => country.code === passport.country)?.name;
  const groups: { title: string; links: [string, string][] }[] = [
    { title: "About you", links: [["basics", "Your details"], ["occupation", "Occupation"], ["skills", "Skills"], ["languages", "Languages"]] },
    { title: "Experience", links: [["experience", "Experience and availability"], ["education", "Education"], ["training", "Training"], ["employment-history", "Employment history"]] },
    {
      title: "What you are looking for",
      links: [["preferred-countries", "Countries"], ["preferred-industries", "Industries"], ["preferred-employment-types", "Employment types"], ["authorizations", "Work authorisation"]],
    },
    {
      title: "Visibility and documents",
      links: [...(findWorkers ? ([["find-workers", "Find Workers"]] as [string, string][]) : []), ["documents", "Documents"], ["access-log", "Access log"]],
    },
  ];

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title="CHARA Worker Passport"
        description="Your profile as employers see it once you share it. Every part saves on its own."
        breadcrumb={<Breadcrumbs items={[{ label: "Dashboard", href: homePath(lang, user.accountKind) }, { label: "Edit profile" }]} />}
      />

      <Card padding="lg" elevated className="flex flex-row flex-wrap items-center gap-4 rounded-2xl">
        <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-full bg-muted text-h3 font-medium">
          {initials}
        </span>
        <div className="grid min-w-0 flex-1 gap-0.5">
          <p className="text-h3 wrap-anywhere">{fullName || "Your name"}</p>
          <p className="text-body text-muted-foreground wrap-anywhere">
            {[passport.headline, [passport.city, countryName].filter(Boolean).join(", ")].filter(Boolean).join(" · ") || "Add a headline and your country below."}
          </p>
        </div>
      </Card>

      <div className="grid items-start gap-page xl:grid-cols-[minmax(0,1fr)_22rem]">
        <aside className="grid gap-page xl:sticky xl:top-24 xl:col-start-2 xl:row-start-1 xl:max-h-[calc(100dvh-7rem)] xl:overflow-y-auto">
          <nav aria-label="Profile sections" className="hidden xl:block">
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
          <Section id="completeness" title="Completeness">
            <CompletenessCard lang={lang} completeness={completeness} />
          </Section>
        </aside>
        <div className="grid min-w-0 gap-page xl:col-start-1 xl:row-start-1">
          <GroupLabel>About you</GroupLabel>
          <Section id="basics" title="Your details">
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
          <Section id="occupation" title="Occupation">
            <OccupationForm occupationId={passport.occupationId} occupations={occupations} />
          </Section>
          <Section id="skills" title="Skills">
            <SkillsSection skills={passport.skills} max={limits.skillsMax} />
          </Section>
          <Section id="languages" title="Languages">
            <LanguagesSection languages={passport.languages} options={languages} />
          </Section>
          <GroupLabel>Experience</GroupLabel>
          <Section id="experience" title="Experience and availability">
            <ExperienceForm
              windowMonths={limits.availabilityWindowMonths}
              initial={{
                yearsExperience: passport.yearsExperience === null ? "" : String(passport.yearsExperience),
                availability: passport.availability ?? "",
                availableFrom: passport.availableFrom ?? "",
              }}
            />
          </Section>
          <Section
            id="education"
            title="Education"
            description={`Schools, colleges and universities. ${SENSITIVE_DETAILS_NOTICE}`}
          >
            <EducationSection entries={passport.education} />
          </Section>
          <Section
            id="training"
            title="Training"
            description={`Courses and qualifications you completed. ${SENSITIVE_DETAILS_NOTICE}`}
          >
            <TrainingSection entries={passport.training} max={limits.trainingMax} />
          </Section>
          <Section
            id="employment-history"
            title="Employment history"
            description={`The jobs you have had, by month. ${SENSITIVE_DETAILS_NOTICE}`}
          >
            <EmploymentHistorySection
              entries={passport.employmentHistory}
              countries={countries}
              max={limits.employmentHistoryMax}
            />
          </Section>
          <GroupLabel>What you are looking for</GroupLabel>
          <Section id="preferred-countries" title="Preferred countries">
            <PreferredCountriesSection selected={passport.preferredCountries} countries={countries} />
          </Section>
          <Section id="preferred-industries" title="Preferred industries">
            <PreferredIndustriesSection
              selected={passport.preferredIndustries}
              industries={industries}
              max={limits.preferredIndustriesMax}
            />
          </Section>
          <Section id="preferred-employment-types" title="Preferred employment types">
            <PreferredEmploymentTypesSection selected={passport.preferredEmploymentTypes} />
          </Section>
          <Section
            id="authorizations"
            title="Work authorisation"
            description="The countries where you may work. Add only the country and, if there is one, the date it expires."
          >
            <AuthorizationsSection
              authorizations={passport.authorizations}
              countries={countries}
              expiryYears={limits.authorizationExpiryYears}
            />
          </Section>
          <GroupLabel>Visibility and documents</GroupLabel>
          {findWorkers ? (
            <Section
              id="find-workers"
              title="Find Workers"
              description="Employers and recruitment companies look for workers in Find Workers. They see your card only if you turn it on, and never your name."
            >
              <FindWorkersPreview countries={countries} languages={languages} occupations={occupations} industries={industries} />
            </Section>
          ) : null}
          <Section
            id="documents"
            title="Manage documents"
            description="Only you can see your documents: they are stored privately and you can download, rename or delete them here."
          >
            <DocumentsSection />
          </Section>
          <Section
            id="access-log"
            title="Access log"
            description="Every time an organisation opens one of your documents, it is recorded here with the date and time. If you do not recognise an entry, report it."
          >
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
